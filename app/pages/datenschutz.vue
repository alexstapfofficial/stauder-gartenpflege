<script setup lang="ts">
const page = await useLegalPage('/datenschutz')
</script>

<template>
  <LegalPage
    v-if="page"
    :page="page"
  />
</template>
