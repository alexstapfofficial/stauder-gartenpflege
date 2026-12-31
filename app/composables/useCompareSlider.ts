import type { ComputedRef, Ref } from 'vue'
import {
  GALLERY_SLIDER_DEFAULT,
  GALLERY_SLIDER_MAX,
  GALLERY_SLIDER_MIN,
  GALLERY_SLIDER_STEP
} from '~/constants/gallery'

export interface CompareSlider {
  /** Divider position in percent, measured from the left edge. */
  value: ComputedRef<number>
  startDrag: (event: PointerEvent) => void
  drag: (event: PointerEvent) => void
  endDrag: (event: PointerEvent) => void
  jumpTo: (event: MouseEvent) => void
  onKeydown: (event: KeyboardEvent) => void
}

function clampToRange(value: number): number {
  return Math.min(GALLERY_SLIDER_MAX, Math.max(GALLERY_SLIDER_MIN, value))
}

/** Target position for a key, or null if the key does not concern the slider. */
function positionForKey(key: string, current: number): number | null {
  switch (key) {
    case 'ArrowRight':
    case 'ArrowUp':
      return clampToRange(current + GALLERY_SLIDER_STEP)
    case 'ArrowLeft':
    case 'ArrowDown':
      return clampToRange(current - GALLERY_SLIDER_STEP)
    case 'Home':
      return GALLERY_SLIDER_MIN
    case 'End':
      return GALLERY_SLIDER_MAX
    default:
      return null
  }
}

/**
 * Before/after divider inside `container`. Scroll drives it on phones until the
 * visitor drags, clicks or uses a key, which takes over for good.
 */
export function useCompareSlider(container: Ref<HTMLElement | null>): CompareSlider {
  const { progress, enabled, release } = useScrollWipe(container)
  const manual = ref(GALLERY_SLIDER_DEFAULT)
  let activePointer: number | null = null

  // Travel runs 0→100, the divider the other way: it starts on "Vorher" and
  // wipes across to "Nachher" as the tile rises through the viewport.
  const value = computed(() =>
    enabled.value ? GALLERY_SLIDER_MAX - progress.value : manual.value
  )

  function takeOver(position: number): void {
    manual.value = position
    release()
  }

  function positionFrom(event: MouseEvent, element: HTMLElement): number {
    const { left, width } = element.getBoundingClientRect()
    return clampToRange((event.clientX - left) / width * GALLERY_SLIDER_MAX)
  }

  function jumpTo(event: MouseEvent): void {
    // Clicks triggered by assistive technology or scripts carry no position.
    if (!container.value || event.detail === 0) return
    takeOver(positionFrom(event, container.value))
  }

  function startDrag(event: PointerEvent): void {
    if (!event.isPrimary || event.button !== 0) return
    // Captured, the divider receives every move and the end, wherever they happen.
    const divider = event.currentTarget as HTMLElement
    divider.setPointerCapture(event.pointerId)
    activePointer = event.pointerId
    takeOver(value.value)
  }

  function drag(event: PointerEvent): void {
    if (event.pointerId !== activePointer || !container.value) return
    manual.value = positionFrom(event, container.value)
  }

  function endDrag(event: PointerEvent): void {
    if (event.pointerId === activePointer) activePointer = null
  }

  function onKeydown(event: KeyboardEvent): void {
    // Leave browser shortcuts such as Alt + arrow left alone.
    if (event.altKey || event.ctrlKey || event.metaKey) return
    const position = positionForKey(event.key, value.value)
    if (position === null) return
    event.preventDefault()
    takeOver(position)
  }

  return { value, startDrag, drag, endDrag, jumpTo, onKeydown }
}
