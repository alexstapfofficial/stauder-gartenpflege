import {
  GROWTH_ALPHA_STEPS,
  GROWTH_COLOR_STEPS
} from '~/constants/logoIntro'

export type Rgb = [number, number, number]

export interface GrowthColors {
  fresh: Rgb
  grown: Rgb
}

export interface GrowthMap {
  /** Zeitpunkt (0–255) je Bildpunkt. */
  time: Uint8Array
  /** Deckung (0–255) je Bildpunkt. */
  coverage: Uint8Array
  /** Sichtbare Bildpunkte, nach Zeitpunkt sortiert. */
  order: Uint32Array
  /** firstAt[t]: Stelle in `order`, ab der Bildpunkte mit Zeitpunkt >= t stehen. */
  firstAt: Uint32Array
}

const TIME_STEPS = 256

/** Zeitwert, bei dem auch der jüngste Trieb die Logofarbe erreicht hat. */
export const GROWTH_END = TIME_STEPS - 1 + GROWTH_COLOR_STEPS

/** Sortiert die Bildpunkte der Karte nach ihrem Zeitpunkt (Counting Sort). */
export function indexGrowthMap(rgba: Uint8ClampedArray): GrowthMap {
  const pixels = rgba.length / 4
  const time = new Uint8Array(pixels)
  const coverage = new Uint8Array(pixels)
  const firstAt = new Uint32Array(TIME_STEPS + 1)

  for (let i = 0; i < pixels; i++) {
    time[i] = rgba[i * 4]!
    coverage[i] = rgba[i * 4 + 1]!
    if (coverage[i]) firstAt[time[i]! + 1]!++
  }
  for (let t = 0; t < TIME_STEPS; t++) firstAt[t + 1]! += firstAt[t]!

  const order = new Uint32Array(firstAt[TIME_STEPS]!)
  const next = firstAt.slice()
  for (let i = 0; i < pixels; i++) {
    if (coverage[i]) order[next[time[i]!]!++] = i
  }

  return { time, coverage, order, firstAt }
}

/**
 * Zeichnet den Stand `now` in `target`. Es werden nur Bildpunkte angefasst, die
 * sich seit dem Stand `previous` noch verändert haben können.
 */
export function paintGrowth(
  target: Uint8ClampedArray,
  { time, coverage, order, firstAt }: GrowthMap,
  now: number,
  previous: number,
  colors: GrowthColors
): void {
  const oldest = Math.floor(Math.min(now, previous) - GROWTH_COLOR_STEPS - 1)
  const from = firstAt[Math.min(TIME_STEPS - 1, Math.max(0, oldest))]!
  const to = firstAt[Math.min(TIME_STEPS, Math.max(0, Math.ceil(now)))]!

  for (let i = from; i < to; i++) {
    const pixel = order[i]!
    const offset = pixel * 4
    const age = now - time[pixel]!
    const mix = clamp01(age / GROWTH_COLOR_STEPS)
    for (let channel = 0; channel < 3; channel++) {
      const fresh = colors.fresh[channel]!
      target[offset + channel] = fresh + (colors.grown[channel]! - fresh) * mix
    }
    target[offset + 3] = coverage[pixel]! * clamp01(age / GROWTH_ALPHA_STEPS)
  }
}
