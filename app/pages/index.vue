<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData(`content-${route.path}`, () =>
  queryCollection('home').path(route.path).first()
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

useSeoMeta({
  title: page.value?.title,
  description: page.value?.description
})

await useSectionJumpFonts()
</script>

<template>
  <ContentRenderer
    v-if="page"
    :value="page"
  />
</template>
