import type { Ref } from 'vue'

interface WhatsappDialog {
  isOpen: Ref<boolean>
  open: () => void
  close: () => void
}

/**
 * Gemeinsamer Zustand der Rückfrage „Weiter zu WhatsApp?“. Den Dialog selbst
 * lädt WhatsappDialogLoader in app.vue genau einmal, jeder WhatsApp-Link öffnet nur ihn.
 */
export function useWhatsappDialog(): WhatsappDialog {
  const isOpen = useState('whatsapp-dialog-open', () => false)

  return {
    isOpen,
    open: () => { isOpen.value = true },
    close: () => { isOpen.value = false }
  }
}
