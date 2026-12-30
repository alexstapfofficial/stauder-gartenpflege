<script setup lang="ts">
/** Das Baumlogo, füllt sein Elternelement. */
withDefaults(defineProps<{
  alt?: string
}>(), {
  alt: ''
})
</script>

<template>
  <img
    src="/img/logo.svg"
    :alt="alt"
    class="w-full h-full object-contain dark:hidden"
  >
  <!-- Dark mode: the logo shape as a mask, filled with the gold accent -->
  <span
    class="hidden dark:block w-full h-full bg-sun mask-[url(/img/logo.svg)] mask-contain mask-center mask-no-repeat"
    aria-hidden="true"
  />
</template>
