<script setup lang="ts">
/**
 * Zweistufiger Schalter für Hell/Dunkel. Setzt die Präferenz von
 * @nuxtjs/color-mode, die als Cookie erhalten bleibt — ab dem ersten Klick
 * gilt also die Wahl des Besuchers statt der Systemeinstellung.
 */
const colorMode = useColorMode()

const MODES = [
  { value: 'light', icon: 'i-lucide-sun', label: 'Helles Design' },
  { value: 'dark', icon: 'i-lucide-moon', label: 'Dunkles Design' }
] as const

function select(value: string): void {
  colorMode.preference = value
}
</script>

<template>
  <!-- Serverseitig ist die Präferenz unbekannt; ohne ClientOnly entstünde ein
       Hydration-Mismatch. Der Platzhalter hält solange die Größe frei. -->
  <ClientOnly>
    <div
      role="group"
      aria-label="Farbschema wählen"
      class="inline-flex items-center gap-0.5 p-0.5 rounded-full border border-line bg-bg/90 backdrop-blur-sm"
    >
      <button
        v-for="mode in MODES"
        :key="mode.value"
        type="button"
        :aria-label="mode.label"
        :aria-pressed="colorMode.value === mode.value"
        class="w-7 h-7 rounded-full flex items-center justify-center transition-colors"
        :class="colorMode.value === mode.value
          ? 'bg-accent text-accent-ink'
          : 'text-muted hover:text-ink'"
        @click="select(mode.value)"
      >
        <UIcon
          :name="mode.icon"
          class="w-4 h-4"
        />
      </button>
    </div>

    <template #fallback>
      <div
        class="h-8 w-16 rounded-full border border-line"
        aria-hidden="true"
      />
    </template>
  </ClientOnly>
</template>
