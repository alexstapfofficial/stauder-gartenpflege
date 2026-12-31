<script setup lang="ts">
/**
 * Haupt-CTA „Termin anfragen“, geteilt von Logo-Intro und Hero. Am Handy per
 * Rückfrage zu WhatsApp, am Rechner zum Kontaktbereich im Footer.
 */
import { WHATSAPP_HREF } from '~/constants/contact'

// Geteilt von den beiden Varianten, damit sie nicht auseinanderlaufen.
const CTA_STYLE = 'background-color: var(--color-accent); color: var(--color-accent-ink);'
const CTA_CLASS = 'hover:opacity-90 transition-opacity font-medium px-6 rounded-full'

const { open: openWhatsappDialog } = useWhatsappDialog()
</script>

<template>
  <UButton
    :to="WHATSAPP_HREF"
    target="_blank"
    rel="noopener noreferrer"
    size="lg"
    :style="CTA_STYLE"
    :class="`lg:hidden ${CTA_CLASS}`"
    aria-haspopup="dialog"
    @click.prevent="openWhatsappDialog"
  >
    <slot>Termin anfragen</slot>
  </UButton>
  <UButton
    to="#kontakt"
    size="lg"
    :style="CTA_STYLE"
    :class="`hidden lg:inline-flex ${CTA_CLASS}`"
  >
    <slot>Termin anfragen</slot>
  </UButton>
</template>
