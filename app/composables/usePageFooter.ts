import type { ComputedRef, Ref } from 'vue'
import type { Collections, MinimarkNode } from '@nuxt/content'
import { FOOTER_TAG } from '~/constants/content'

type HomePage = Collections['home']

interface PageFooter {
  main: ComputedRef<HomePage | null>
  footer: ComputedRef<HomePage | null>
}

const isFooter = (node: MinimarkNode): boolean => Array.isArray(node) && node[0] === FOOTER_TAG

/**
 * Trennt den Kontaktbereich vom übrigen Seiteninhalt. Er wird weiter in
 * content/index.md gepflegt, gehört als Seitenfuß aber neben <main>, nicht hinein.
 */
export function usePageFooter(page: Ref<HomePage | null | undefined>): PageFooter {
  const pick = (matches: (node: MinimarkNode) => boolean): HomePage | null => {
    if (!page.value) return null
    const { body } = page.value
    return { ...page.value, body: { ...body, value: body.value.filter(matches) } }
  }

  return {
    main: computed(() => pick(node => !isFooter(node))),
    footer: computed(() => pick(isFooter))
  }
}
