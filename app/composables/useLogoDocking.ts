import type { CSSProperties, Ref } from 'vue'
import {
  ARROW_FADE_END,
  CLOSE_GAP_MS,
  DOCK_PROGRESS,
  GROWTH_SCROLL_THRESHOLD,
  LOGO_TRAVEL_START,
  NAV_HEIGHT,
  NAV_LOGO_SIZE,
  NAV_REVEAL_START,
  SCROLL_IDLE_MS,
  TEXT_FADE_END,
  TEXT_FADE_SHIFT
} from '~/constants/logoIntro'

interface DockingElements {
  /** Gesamter Intro-Bereich, seine Höhe ist die Scrollstrecke. */
  section: Ref<HTMLElement | null>
  /** Der beim Scrollen stehende, bildschirmhohe Teil. */
  pin: Ref<HTMLElement | null>
  /** Platz des großen Logos im Layout. */
  slot: Ref<HTMLElement | null>
}

interface DockingOptions {
  grown: Ref<boolean>
  onScrollStart: () => void
  /** Vor jeder Messung des Layouts, z. B. um Schriftgrößen anzupassen. */
  beforeLayout: () => void
}

export interface LogoDocking {
  logoStyle: Ref<CSSProperties>
  textStyle: Ref<CSSProperties>
  arrowStyle: Ref<CSSProperties>
  start: () => void
  /** Nach Änderungen am Layout neu messen. */
  layout: () => void
  scrollToContent: () => void
}

function easeInOut(x: number): number {
  return x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2
}

function fadeStyle(hidden: number): CSSProperties {
  return { opacity: 1 - hidden, visibility: hidden >= 1 ? 'hidden' : undefined }
}

/**
 * Führt das Logo mit dem Scrollen in die Navigationsleiste. Bis zur Ankunft
 * folgt es in beide Richtungen, danach bleibt die Leiste fertig stehen und der
 * Intro-Bereich entfällt, sobald das Scrollen ruht.
 */
export function useLogoDocking(
  { section, pin, slot }: DockingElements,
  { grown, onScrollStart, beforeLayout }: DockingOptions
): LogoDocking {
  const { phase, setPhase, setNavReveal } = useLogoIntro()
  const logoStyle = ref<CSSProperties>({})
  const textStyle = ref<CSSProperties>({})
  const arrowStyle = ref<CSSProperties>({})

  let size = NAV_LOGO_SIZE
  let centreY = NAV_HEIGHT
  let touching = false
  let idleTimer = 0

  function readProgress(): number {
    if (phase.value !== 'running') return 1
    const distance = (section.value?.offsetHeight ?? 0) - (pin.value?.offsetHeight ?? 0)
    return distance > 0 ? clamp01(window.scrollY / distance) : 0
  }

  function update(): void {
    const progress = readProgress()
    if (progress > GROWTH_SCROLL_THRESHOLD) onScrollStart()

    const span = DOCK_PROGRESS - LOGO_TRAVEL_START
    const travel = easeInOut(clamp01((progress - LOGO_TRAVEL_START) / span))
    const currentSize = size + (NAV_LOGO_SIZE - size) * travel
    const x = (document.documentElement.clientWidth - currentSize) / 2
    const y = centreY + (NAV_HEIGHT - centreY) * travel - currentSize / 2
    logoStyle.value = {
      width: `${size}px`,
      height: `${size}px`,
      transform: `translate(${x}px, ${y}px) scale(${currentSize / size})`
    }

    const textHidden = clamp01(progress / TEXT_FADE_END)
    textStyle.value = {
      ...fadeStyle(textHidden),
      transform: `translateY(${-textHidden * TEXT_FADE_SHIFT}px)`
    }
    arrowStyle.value = fadeStyle(clamp01(progress / ARROW_FADE_END))
    setNavReveal(clamp01((progress - NAV_REVEAL_START) / (DOCK_PROGRESS - NAV_REVEAL_START)))

    if (phase.value === 'running' && progress >= DOCK_PROGRESS) {
      setPhase('docked')
      settle()
    }
  }

  function layout(): void {
    if (!pin.value || !slot.value) return
    // Entfällt der Bereich gerade, gibt es nichts mehr zu messen.
    if (phase.value === 'pending' || phase.value === 'done') return
    beforeLayout()
    const box = slot.value.getBoundingClientRect()
    size = Math.max(1, box.height)
    centreY = box.top - pin.value.getBoundingClientRect().top + box.height / 2
    update()
  }

  /** Das Logo der Navigation übernimmt, sobald das wandernde fertig ist. */
  function settle(): void {
    if (phase.value !== 'docked' || !grown.value) return
    setPhase('settled')
    collapseWhenIdle()
  }

  function collapseWhenIdle(): void {
    clearTimeout(idleTimer)
    if (phase.value !== 'settled') return
    idleTimer = window.setTimeout(() => {
      if (!touching) collapse()
    }, SCROLL_IDLE_MS)
  }

  /** Entfernt den Intro-Bereich, ohne dass sich der sichtbare Inhalt versetzt. */
  function collapse(): void {
    const content = section.value?.nextElementSibling
    const before = content?.getBoundingClientRect().top ?? 0
    setPhase('done')
    stopListening()
    if (!content) return

    const shift = content.getBoundingClientRect().top - before
    window.scrollTo({ top: Math.max(0, window.scrollY + shift), behavior: 'instant' })

    // Oberhalb des Inhalts ist nichts mehr: den Rest weich nachrücken lassen.
    const gap = before - content.getBoundingClientRect().top
    if (gap > 1) {
      content.parentElement?.animate(
        [{ transform: `translateY(${gap}px)` }, { transform: 'none' }],
        { duration: CLOSE_GAP_MS, easing: 'cubic-bezier(.2, .7, .2, 1)' }
      )
    }
  }

  function onScroll(): void {
    if (phase.value === 'running') update()
    collapseWhenIdle()
  }

  function onResize(): void {
    layout()
    collapseWhenIdle()
  }

  function onTouch(event: TouchEvent): void {
    touching = event.touches.length > 0
    collapseWhenIdle()
  }

  function stopListening(): void {
    clearTimeout(idleTimer)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onResize)
    for (const type of ['touchstart', 'touchend', 'touchcancel'] as const) {
      window.removeEventListener(type, onTouch)
    }
  }

  function start(): void {
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onResize, { passive: true })
    for (const type of ['touchstart', 'touchend', 'touchcancel'] as const) {
      window.addEventListener(type, onTouch, { passive: true })
    }
    layout()
  }

  function scrollToContent(): void {
    const top = section.value?.nextElementSibling?.getBoundingClientRect().top ?? 0
    // Weich oder sofort entscheidet scroll-behavior in main.css (reduzierte Bewegung)
    window.scrollTo({ top: window.scrollY + top - NAV_HEIGHT, behavior: 'auto' })
  }

  watch(grown, settle)
  onBeforeUnmount(stopListening)

  return { logoStyle, textStyle, arrowStyle, start, layout, scrollToContent }
}
