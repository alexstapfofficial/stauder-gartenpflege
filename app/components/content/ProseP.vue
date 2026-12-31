<!-- Absatz im Fließtext, ersetzt ProseP von Nuxt UI (spart dessen Varianten-Logik beim Laden).
     Die Zeilenhöhe kommt aus der umgebenden Komponente. -->
<template>
  <p class="text-pretty leading-[inherit] my-0">
    <slot />
  </p>
</template>
