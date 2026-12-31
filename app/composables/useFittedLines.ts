import type { Ref } from 'vue'

export interface FittedLines {
  /** Schriftgrößen neu berechnen, z. B. nach dem Laden der Schrift. */
  fit: () => void
}

/** Groß gemessen, weil Browser die Maße auf ganze Pixel runden. */
const MEASURE_SIZE = 1000

/**
 * Bringt alle Zeilen (Kindelemente) auf dieselbe sichtbare Breite, die des
 * Containers. Gemessen wird die Schrift ohne ihre seitlichen Abstände.
 */
export function useFittedLines(container: Ref<HTMLElement | null>): FittedLines {
  let context: CanvasRenderingContext2D | null = null

  function fit(): void {
    const el = container.value
    context ??= document.createElement('canvas').getContext('2d')
    if (!el || !context) return

    const width = el.getBoundingClientRect().width
    for (const line of el.children as HTMLCollectionOf<HTMLElement>) {
      const { fontFamily, fontWeight } = getComputedStyle(line)
      context.font = `${fontWeight} ${MEASURE_SIZE}px ${fontFamily}`
      const box = context.measureText(line.textContent?.trim() ?? '')
      const ink = box.actualBoundingBoxLeft + box.actualBoundingBoxRight
      if (ink <= 0) continue

      // Direkt gesetzt statt über Vue: Die Position des Logos wird gleich
      // danach aus dem fertigen Layout gemessen.
      line.style.fontSize = `${width / ink * MEASURE_SIZE}px`
      line.style.textIndent = `${box.actualBoundingBoxLeft * width / ink}px`
    }
  }

  return { fit }
}
