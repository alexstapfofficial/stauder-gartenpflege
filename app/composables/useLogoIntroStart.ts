/**
 * Startet das Intro, sobald die Startseite steht, höchstens einmal je Besuch.
 * Beim ersten Laden hat das Skript im Seitenkopf schon entschieden, beim
 * Wechsel von einer anderen Seite wird hier entschieden.
 */
export function useLogoIntroStart(run: () => void): void {
  const { phase, setPhase } = useLogoIntro()

  if (import.meta.server) {
    useHead({
      script: [{ key: 'logo-intro', innerHTML: LOGO_INTRO_HEAD_SCRIPT, tagPosition: 'head' }]
    })
  }

  const isFirstLoad = useNuxtApp().isHydrating

  /** Browser springt nach unten: kein Intro, es gilt weiter als nicht gelaufen. */
  function cancel(): void {
    if (phase.value !== 'done') setPhase('pending')
  }

  onMounted(() => {
    if (phase.value !== 'pending') return
    const startedByHead = document.documentElement.dataset.logoIntro === 'running'
    if (isFirstLoad ? !startedByHead : !mayRunLogoIntro()) return

    // Die vorige Seite kann gescrollt gewesen sein; das ist kein Scrollen im Intro.
    if (!isFirstLoad) window.scrollTo({ top: 0, behavior: 'instant' })
    window.addEventListener(SCROLL_RESTORED_EVENT, cancel, { once: true })
    setPhase('running')
    run()
  })

  // Wer mittendrin geht, hat das Intro gesehen; andere Seiten brauchen die
  // fertige Navigationsleiste.
  onBeforeUnmount(() => {
    window.removeEventListener(SCROLL_RESTORED_EVENT, cancel)
    if (phase.value !== 'pending') setPhase('done')
  })
}
