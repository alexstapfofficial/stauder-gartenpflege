import type { Ref } from 'vue'
import {
  GALLERY_WIPE_END,
  GALLERY_WIPE_MAX_WIDTH,
  GALLERY_WIPE_START
} from '~/constants/gallery'

export interface ScrollWipe {
  /** 0–100, tracking the element's travel through the viewport. */
  progress: Ref<number>
  /** Whether scroll is currently driving the value. */
  enabled: Ref<boolean>
  /** Hand control over permanently, e.g. once the visitor drags. */
  release: () => void
}

/**
 * Derives a 0–100 progress value from how far an element has travelled through
 * the viewport. Phones only, off when the visitor prefers reduced motion, and
 * released for good as soon as they take over manually.
 */
export function useScrollWipe(target: Ref<HTMLElement | null>): ScrollWipe {
  const progress = ref(0)
  const enabled = ref(false)

  let frame = 0
  let visible = false
  let observer: IntersectionObserver | null = null

  function measure(): void {
    frame = 0
    const el = target.value
    if (!el || !enabled.value) return

    const rect = el.getBoundingClientRect()
    const centre = rect.top + rect.height / 2
    const span = window.innerHeight * (GALLERY_WIPE_START - GALLERY_WIPE_END)
    const ratio = (window.innerHeight * GALLERY_WIPE_START - centre) / span

    progress.value = Math.min(100, Math.max(0, ratio * 100))
  }

  function schedule(): void {
    if (!visible || frame) return
    frame = requestAnimationFrame(measure)
  }

  function release(): void {
    enabled.value = false
    if (frame) {
      cancelAnimationFrame(frame)
      frame = 0
    }
  }

  function stopListening(): void {
    observer?.disconnect()
    observer = null
    window.removeEventListener('scroll', schedule)
    window.removeEventListener('resize', schedule)
    if (frame) cancelAnimationFrame(frame)
  }

  onMounted(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isPhone = window.matchMedia(`(max-width: ${GALLERY_WIPE_MAX_WIDTH - 1}px)`).matches
    const el = target.value
    if (reducedMotion || !isPhone || !el) return

    enabled.value = true

    // Only the tiles on screen are measured, so scrolling stays cheap.
    observer = new IntersectionObserver((entries) => {
      visible = entries[0]?.isIntersecting ?? false
      if (visible) schedule()
    })
    observer.observe(el)

    window.addEventListener('scroll', schedule, { passive: true })
    window.addEventListener('resize', schedule, { passive: true })
    measure()
  })

  onBeforeUnmount(stopListening)

  return { progress, enabled, release }
}
