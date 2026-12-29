<script setup lang="ts">
const page = await useLegalPage('/impressum')
</script>

<template>
  <LegalPage
    v-if="page"
    :page="page"
  />
</template>
