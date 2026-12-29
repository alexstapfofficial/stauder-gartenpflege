import type { Ref } from 'vue'
import type { Collections } from '@nuxt/content'

/** Loads a legal page (Impressum, Datenschutz) and wires up its SEO meta. */
export async function useLegalPage(
  path: string
): Promise<Ref<Collections['legal'] | null | undefined>> {
  // Captured before the await: a plain composable loses the Nuxt instance
  // across awaits, and only <script setup> restores it automatically.
  const nuxtApp = useNuxtApp()

  const { data } = await useAsyncData(`legal-${path}`, () =>
    queryCollection('legal').path(path).first()
  )

  if (!data.value) {
    throw createError({ statusCode: 404, statusMessage: 'Seite nicht gefunden', fatal: true })
  }

  nuxtApp.runWithContext(() => {
    useSeoMeta({
      title: data.value?.title,
      description: data.value?.description
    })
  })

  return data
}
