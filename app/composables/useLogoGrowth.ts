import type { Ref } from 'vue'
import {
  GROWTH_MAP_SIZE,
  GROWTH_MAP_SRC,
  GROWTH_MAP_TIMEOUT_MS,
  GROWTH_MAX_FRAME_SECONDS,
  GROWTH_SCROLL_SPEED,
  GROWTH_SECONDS,
  NAME_APPEARS_AT
} from '~/constants/logoIntro'
import type { GrowthColors, GrowthMap, Rgb } from '~/utils/logoGrowth'

export interface LogoGrowth {
  /** Das Logo ist vollständig, logo.svg kann den Canvas ablösen. */
  grown: Ref<boolean>
  /** Der Name darf einblenden. */
  named: Ref<boolean>
  start: () => void
  /** Ab jetzt schneller fertig wachsen, weil gescrollt wird. */
  accelerate: () => void
}

function createContext(size: number): CanvasRenderingContext2D | null {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  return canvas.getContext('2d', { willReadFrequently: true })
}

/** Liest einen Farb-Token als RGB, unabhängig von seiner Schreibweise. */
function readToken(name: string): Rgb {
  const context = createContext(1)
  if (!context) return [0, 0, 0]
  context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue(name).trim()
  context.fillRect(0, 0, 1, 1)
  const [r, g, b] = context.getImageData(0, 0, 1, 1).data
  return [r!, g!, b!]
}

/** Eigene Aufgabe für den nächsten Schritt, damit Eingaben dazwischen Platz haben. */
function nextTask(): Promise<void> {
  return new Promise(resolve => setTimeout(resolve))
}

/**
 * Liest die Wachstumskarte in Schritten: entpacken (abseits des Hauptthreads),
 * Pixel auslesen, sortieren. Am Stück würde das die Seite spürbar blockieren.
 */
async function readGrowthMap(image: HTMLImageElement): Promise<GrowthMap | null> {
  const bitmap = await createImageBitmap(image)
  const context = createContext(GROWTH_MAP_SIZE)
  if (!context) return null
  context.drawImage(bitmap, 0, 0)
  bitmap.close()
  const { data } = context.getImageData(0, 0, GROWTH_MAP_SIZE, GROWTH_MAP_SIZE)
  await nextTask()
  return indexGrowthMap(data)
}

/** Lässt das Logo anhand der Wachstumskarte auf einem Canvas wachsen. */
export function useLogoGrowth(canvas: Ref<HTMLCanvasElement | null>): LogoGrowth {
  const colorMode = useColorMode()
  const grown = ref(false)
  const named = ref(false)

  let map: GrowthMap | null = null
  let pixels: ImageData | null = null
  let colors: GrowthColors | null = null
  let image: HTMLImageElement | null = null
  let frame = 0
  let timeout = 0
  let lastFrame = 0
  let progress = 0
  let painted = 0
  let speed = 1

  function release(): void {
    cancelAnimationFrame(frame)
    clearTimeout(timeout)
    if (image) image.onload = image.onerror = null
    image = map = pixels = null
  }

  function finish(): void {
    named.value = true
    grown.value = true
    release()
  }

  function paint(): void {
    const context = canvas.value?.getContext('2d')
    if (!context || !map || !pixels) return
    colors ??= { fresh: readToken('--color-sprout'), grown: readToken('--color-logo') }
    const now = progress * GROWTH_END
    paintGrowth(pixels.data, map, now, painted, colors)
    painted = now
    context.putImageData(pixels, 0, 0)
  }

  function tick(timestamp: number): void {
    const seconds = Math.min(GROWTH_MAX_FRAME_SECONDS, (timestamp - lastFrame) / 1000)
    lastFrame = timestamp
    progress = Math.min(1, progress + Math.max(0, seconds) / GROWTH_SECONDS * speed)
    if (progress >= NAME_APPEARS_AT) named.value = true
    if (progress >= 1) return finish()
    paint()
    frame = requestAnimationFrame(tick)
  }

  async function grow(): Promise<void> {
    const source = image
    if (!source) return
    const read = await readGrowthMap(source).catch(() => null)
    // Inzwischen verlassen oder zu spät: release() hat das Bild schon freigegeben.
    if (image !== source) return
    clearTimeout(timeout)
    if (!read) return finish()
    map = read
    pixels = new ImageData(GROWTH_MAP_SIZE, GROWTH_MAP_SIZE)
    lastFrame = performance.now()
    frame = requestAnimationFrame(tick)
  }

  function start(): void {
    image = new Image()
    image.onload = grow
    image.onerror = finish
    image.src = GROWTH_MAP_SRC
    timeout = window.setTimeout(finish, GROWTH_MAP_TIMEOUT_MS)
  }

  // Nach dem Umschalten alles in den neuen Farben zeichnen, auch Gewachsenes.
  watch(() => colorMode.value, () => {
    colors = null
    painted = 0
    paint()
  }, { flush: 'post' })

  onBeforeUnmount(release)

  function accelerate(): void {
    speed = GROWTH_SCROLL_SPEED
  }

  return { grown, named, start, accelerate }
}
