<script setup lang="ts">
const route = useRoute()

const { data: page } = await useAsyncData(`content-${route.path}`, () =>
  queryCollection('home').path(route.path).first()
)

if (!page.value) {
  throw createError({ statusCode: 404, statusMessage: 'Page not found', fatal: true })
}

const { main, footer } = usePageFooter(page)

useSeoMeta({
  title: page.value?.title,
  description: page.value?.description
})
</script>

<template>
  <div>
    <UMain>
      <ContentRenderer
        v-if="main"
        :value="main"
      />
    </UMain>
    <ContentRenderer
      v-if="footer"
      :value="footer"
    />
  </div>
</template>
