import type { Ref } from 'vue'

/**
 * pending: lief noch nicht · running: Logo wächst oder ist unterwegs ·
 * docked: Leiste fertig, Logo wächst dort zu Ende · settled: Logo der
 * Navigation hat übernommen · done: Intro-Bereich ist entfernt.
 */
export type LogoIntroPhase = 'pending' | 'running' | 'docked' | 'settled' | 'done'

export interface LogoIntro {
  phase: Readonly<Ref<LogoIntroPhase>>
  setPhase: (phase: LogoIntroPhase) => void
  /** 0–1: wie weit Leiste, Trennlinie und Halbkreis eingeblendet sind. */
  setNavReveal: (amount: number) => void
}

/**
 * Stand des Logo-Intros, gültig bis zum Neuladen. Zusätzlich steht er als
 * data-logo-intro am <html>, woran die Regeln in logo-intro.css hängen. Das
 * Attribut wird sofort gesetzt, damit Maße direkt danach stimmen.
 */
export function useLogoIntro(): LogoIntro {
  const phase = useState<LogoIntroPhase>('logo-intro-phase', () => 'pending')

  function setPhase(next: LogoIntroPhase): void {
    phase.value = next
    const root = document.documentElement
    if (next === 'pending' || next === 'done') {
      delete root.dataset.logoIntro
      root.style.removeProperty('--nav-reveal')
    } else {
      root.dataset.logoIntro = next
    }
  }

  function setNavReveal(amount: number): void {
    document.documentElement.style.setProperty('--nav-reveal', String(amount))
  }

  return { phase: readonly(phase), setPhase, setNavReveal }
}
