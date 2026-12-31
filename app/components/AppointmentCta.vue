<script setup lang="ts">
/**
 * Haupt-CTA „Termin anfragen“, geteilt von Logo-Intro und Hero. Am Handy per
 * Rückfrage zu WhatsApp, am Rechner zum Kontaktbereich im Footer.
 */
import { WHATSAPP_HREF } from '~/constants/contact'

const { open: openWhatsappDialog } = useWhatsappDialog()
</script>

<template>
  <PillLink
    :to="WHATSAPP_HREF"
    target="_blank"
    rel="noopener noreferrer"
    class="lg:hidden"
    aria-haspopup="dialog"
    @click.prevent="openWhatsappDialog"
  >
    <slot>Termin anfragen</slot>
  </PillLink>
  <PillLink
    to="#kontakt"
    class="max-lg:hidden"
  >
    <slot>Termin anfragen</slot>
  </PillLink>
</template>
