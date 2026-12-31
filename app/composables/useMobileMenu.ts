import type { Ref } from 'vue'

export interface MobileMenu {
  isOpen: Readonly<Ref<boolean>>
  toggle: () => void
  close: () => void
}

/** Zustand des mobilen Menüs. Escape schließt es und fokussiert das Menüsymbol. */
export function useMobileMenu(toggleButton: Ref<HTMLElement | null>): MobileMenu {
  const isOpen = ref(false)

  function toggle(): void {
    isOpen.value = !isOpen.value
  }

  function close(): void {
    isOpen.value = false
  }

  function onKeydown(event: KeyboardEvent): void {
    if (event.key !== 'Escape' || !isOpen.value) return
    close()
    toggleButton.value?.focus()
  }

  onMounted(() => window.addEventListener('keydown', onKeydown))
  onBeforeUnmount(() => window.removeEventListener('keydown', onKeydown))

  return { isOpen: readonly(isOpen), toggle, close }
}
