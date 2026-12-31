<script setup lang="ts">
/**
 * Lädt die WhatsApp-Rückfrage erst, wenn sie zum ersten Mal gebraucht wird.
 * Scheitert das (z. B. Verbindung weg), geht es direkt zu WhatsApp, damit der
 * Klick nie ins Leere läuft.
 */
import { WHATSAPP_HREF } from '~/constants/contact'

const { isOpen, close } = useWhatsappDialog()
const needed = ref(false)

watch(isOpen, (open) => {
  if (open) needed.value = true
})

const WhatsappDialog = defineAsyncComponent({
  loader: () => import('~/components/WhatsappDialog.vue'),
  onError: (_error, _retry, fail) => {
    fail()
    close()
    needed.value = false
    window.location.assign(WHATSAPP_HREF)
  }
})
</script>

<template>
  <WhatsappDialog v-if="needed" />
</template>
