/** Zeiten und Maße des Logo-Intros (PROJ-2), Herkunft: logo-hero-prototyp.html. */

/** Unverändert laden: Rot = Zeitpunkt des Wachstums, Grün = Deckung. */
export const GROWTH_MAP_SRC = '/img/logo-growth-map.png'
export const GROWTH_MAP_SIZE = 900
/** Lädt die Karte bis dahin nicht, erscheint das Logo fertig. */
export const GROWTH_MAP_TIMEOUT_MS = 10_000

export const GROWTH_SECONDS = 4.2
/** Faktor, sobald während des Wachsens gescrollt wird. */
export const GROWTH_SCROLL_SPEED = 3
/** Scroll-Fortschritt (0–1), ab dem das als Scrollen zählt. */
export const GROWTH_SCROLL_THRESHOLD = 0.01
/** Obergrenze je Bild, damit ein pausierter Tab das Wachstum nicht überspringt. */
export const GROWTH_MAX_FRAME_SECONDS = 0.1
/** Zeitstufen der Karte (0–255), in denen ein Trieb die Logofarbe annimmt. */
export const GROWTH_COLOR_STEPS = 26
/** Zeitstufen, in denen ein neuer Bildpunkt deckend wird. */
export const GROWTH_ALPHA_STEPS = 3
/** Anteil des Wachstums, ab dem der Name einblendet. */
export const NAME_APPEARS_AT = 0.7

/** Navigationsleiste und Logo darin, passend zu h-16 und w-24 in app.vue. */
export const NAV_HEIGHT = 64
export const NAV_LOGO_SIZE = 96

/** Abschnitte des Scroll-Fortschritts (0–1). Logo und Leiste enden gemeinsam. */
export const DOCK_PROGRESS = 0.88
export const LOGO_TRAVEL_START = 0.08
export const NAV_REVEAL_START = 0.6
export const TEXT_FADE_END = 0.34
export const ARROW_FADE_END = 0.08
/** Strecke, um die der Text beim Ausblenden nach oben zieht. */
export const TEXT_FADE_SHIFT = 36

/** So lange muss das Scrollen ruhen, bevor der Intro-Bereich entfällt. */
export const SCROLL_IDLE_MS = 160
/** Bleibt beim Entfernen eine Lücke, gleitet der Inhalt in dieser Zeit nach. */
export const CLOSE_GAP_MS = 650
/** So lange nach dem Laden gilt Scrollen ohne Eingabe als Wiederherstellung. */
export const SCROLL_RESTORE_WINDOW_MS = 500
