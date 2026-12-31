/** Abschnitte der Startseite in der Kopfleiste, geteilt um das mittige Logo. */
export const NAV_LINKS_LEFT = [
  { label: 'Leistungen', hash: '#leistungen' },
  { label: 'Über mich', hash: '#ueber-mich' },
  { label: 'Ablauf', hash: '#ablauf' }
] as const

export const NAV_LINKS_RIGHT = [
  { label: 'Galerie', hash: '#galerie' },
  { label: 'Einzugsgebiet', hash: '#einzugsgebiet' }
] as const

/** Alle Abschnitte in Reihenfolge, für das mobile Menü. */
export const NAV_LINKS = [...NAV_LINKS_LEFT, ...NAV_LINKS_RIGHT]

export const CONTACT_HASH = '#kontakt'

/** Verknüpft das Menüsymbol (aria-controls) mit dem mobilen Menü. */
export const MOBILE_MENU_ID = 'mobile-menu'
