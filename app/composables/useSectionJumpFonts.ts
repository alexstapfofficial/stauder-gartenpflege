import { FONT_WAIT_MS, HOME_FONTS } from '~/constants/fonts'

/**
 * Wartet beim Wechsel zu einem Abschnitt der Startseite auf deren Schriften.
 * Kämen sie erst nach dem Sprung, würden Überschriften anders umbrechen und
 * der Abschnitt läge nicht mehr unter der Navigationsleiste.
 */
export async function useSectionJumpFonts(): Promise<void> {
  if (import.meta.server || useNuxtApp().isHydrating || !useRoute().hash) return

  await Promise.race([
    Promise.allSettled(HOME_FONTS.map(font => document.fonts.load(font))),
    new Promise(resolve => setTimeout(resolve, FONT_WAIT_MS))
  ])
}
