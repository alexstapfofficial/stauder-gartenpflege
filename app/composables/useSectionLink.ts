/**
 * Link zu einem Abschnitt der Startseite: dort als reiner Anker, von anderen
 * Seiten aus mit Pfad, weil es den Abschnitt nur auf der Startseite gibt.
 */
export function useSectionLink(): (hash: string) => string {
  const route = useRoute()
  return hash => route.path === '/' ? hash : `/${hash}`
}
