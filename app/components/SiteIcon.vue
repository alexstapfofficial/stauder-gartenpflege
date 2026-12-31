<script setup lang="ts">
import { ICONS, type IconName } from '~/constants/icons'

/** Schmückendes Icon in Textfarbe. Größe über Klassen, z. B. `w-5 h-5`. */
defineProps<{
  name: IconName
}>()
</script>

<template>
  <!-- eslint-disable vue/no-v-html -- feste Zeichnungen aus constants/icons.ts -->
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    class="inline-block align-baseline"
    aria-hidden="true"
    v-html="ICONS[name]"
  />
</template>
