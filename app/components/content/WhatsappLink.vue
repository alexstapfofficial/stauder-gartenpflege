<script setup lang="ts">
import { WHATSAPP_HREF } from '~/constants/contact'

/**
 * Inline-Link zu WhatsApp, für Fließtext im MDC: `:whatsapp-link` oder
 * `:whatsapp-link[anderer Text]`. Die Nummer und die vorausgefüllte
 * Nachricht kommen aus constants/contact.ts, damit im Content keine
 * zweite Kopie entsteht. Der Klick öffnet zuerst die Rückfrage.
 */
withDefaults(defineProps<{
  label?: string
}>(), {
  label: 'WhatsApp'
})

const { open: openWhatsappDialog } = useWhatsappDialog()
</script>

<template>
  <a
    :href="WHATSAPP_HREF"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Per WhatsApp schreiben"
    aria-haspopup="dialog"
    class="underline underline-offset-2 decoration-1 hover:decoration-2"
    @click.prevent="openWhatsappDialog"
  >
    <slot>{{ label }}</slot>
  </a>
</template>
