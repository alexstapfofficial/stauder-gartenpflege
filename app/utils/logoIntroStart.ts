import { GROWTH_MAP_SRC, SCROLL_RESTORE_WINDOW_MS } from '~/constants/logoIntro'

/**
 * Ob das Intro bei diesem Aufruf der Startseite laufen darf: nicht mit Anker,
 * nicht bei reduzierter Bewegung und nicht, wenn eine Position weiter unten
 * wiederhergestellt wird (die merkt sich der Router im Verlaufseintrag).
 *
 * Gleiche Bedingungen wie in LOGO_INTRO_HEAD_SCRIPT, immer beide ändern.
 */
export function mayRunLogoIntro(): boolean {
  return !location.hash
    && !matchMedia('(prefers-reduced-motion: reduce)').matches
    && !(history.state?.scroll?.top > 1)
}

/** Meldet, dass der Browser nach dem Start doch noch eine Position wiederherstellt. */
export const SCROLL_RESTORED_EVENT = 'logo-intro:scroll-restored'

/**
 * Skript für den Seitenkopf. Es schaltet das Intro vor dem ersten Zeichnen ein,
 * damit weder das fertige Logo noch der Aufbau ohne Intro aufblitzt.
 *
 * Beim Neuladen stellt der Browser die Position erst während des Aufbaus wieder
 * her und kündigt das nicht an. Scrollt die Seite also, bevor der Besucher etwas
 * getan hat, war es der Browser: Dann entfällt das Intro.
 *
 * Bewusst als Text: Aus mayRunLogoIntro.toString() entfernt der Server-Build
 * den Zugriff auf location.
 */
export const LOGO_INTRO_HEAD_SCRIPT = `(function () {
  var root = document.documentElement
  var saved = history.state && history.state.scroll
  if (location.hash || (saved && saved.top > 1)) return
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
  root.dataset.logoIntro = 'running'
  var preload = document.createElement('link')
  preload.rel = 'preload'
  preload.as = 'image'
  preload.href = '${GROWTH_MAP_SRC}'
  document.head.appendChild(preload)

  // Safari kennt den Eintrag hier noch nicht, nur die ältere Schnittstelle
  var entry = performance.getEntriesByType('navigation')[0]
  if (entry ? entry.type === 'navigate' : !performance.navigation.type) return
  var inputs = ['wheel', 'touchstart', 'pointerdown', 'keydown']
  function stop() {
    root.style.scrollBehavior = ''
    removeEventListener('scroll', onScroll)
    inputs.forEach(function (type) { removeEventListener(type, stop) })
  }
  function onScroll() {
    var top = scrollY
    if (top <= 1) return
    stop()
    // Die gemerkte Position gilt für die Seite ohne Intro, also nicht mitrücken
    root.style.overflowAnchor = 'none'
    delete root.dataset.logoIntro
    scrollTo(0, top)
    setTimeout(function () { root.style.overflowAnchor = '' }, ${SCROLL_RESTORE_WINDOW_MS})
    dispatchEvent(new Event('${SCROLL_RESTORED_EVENT}'))
  }
  root.style.scrollBehavior = 'auto'
  addEventListener('scroll', onScroll)
  inputs.forEach(function (type) { addEventListener(type, stop, { passive: true }) })
  addEventListener('load', function () { setTimeout(stop, ${SCROLL_RESTORE_WINDOW_MS}) })
})()`
