<script setup lang="ts">
import { WHATSAPP_HREF } from '~/constants/contact'

/** Rückfrage, bevor ein WhatsApp-Link die Seite verlässt. */
const { isOpen, close } = useWhatsappDialog()
</script>

<template>
  <UModal
    v-model:open="isOpen"
    title="Weiter zu WhatsApp?"
    description="Du verlässt diese Seite und kannst mir direkt in WhatsApp schreiben."
    :close="false"
    :ui="{
      // Variablen-Schreibweise, damit tailwind-merge das rounded-lg von Nuxt UI ersetzt
      content: 'max-w-sm rounded-(--radius-card) bg-bg ring-line divide-y-0',
      title: 'text-lg text-ink',
      description: 'text-ink-soft',
      footer: 'justify-end gap-3 pt-0 sm:pt-0'
    }"
  >
    <template #footer>
      <UButton
        variant="ghost"
        size="lg"
        class="font-medium px-5 rounded-full text-accent hover:bg-accent/8 active:bg-accent/8 transition-colors"
        @click="close"
      >
        Abbrechen
      </UButton>
      <!-- Echter Link statt window.open: Popup-Blocker greifen nicht und am
           Handy öffnet sich direkt die App. -->
      <UButton
        :to="WHATSAPP_HREF"
        target="_blank"
        rel="noopener noreferrer"
        size="lg"
        class="font-medium px-5 rounded-full bg-accent hover:bg-accent active:bg-accent text-accent-ink hover:opacity-90 transition-opacity"
        @click="close"
      >
        <template #leading>
          <SiteIcon
            name="whatsapp"
            class="shrink-0 size-5"
          />
        </template>
        Bestätigen
      </UButton>
    </template>
  </UModal>
</template>
