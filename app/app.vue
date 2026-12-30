<script setup lang="ts">
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '~/constants/contact'

useSeoMeta({
  title: 'Stauder Gartenpflege – Dein Garten. Meine Leidenschaft.',
  description: 'Professionelle Gartenpflege im Spessart. Rasenpflege, Rückschnitt, Beetpflege und mehr – zuverlässig, sorgfältig, ohne Chemie.',
  ogTitle: 'Stauder Gartenpflege',
  ogDescription: 'Professionelle Gartenpflege im Spessart.',
  twitterCard: 'summary_large_image'
})

useHead({
  htmlAttrs: { lang: 'de' },
  link: [{ rel: 'icon', href: '/favicon.ico' }],
  meta: [
    { name: 'color-scheme', content: 'light dark' },
    { name: 'darkreader-lock', content: '' }
  ]
})

// Split around the centred logo badge; combined again for the mobile menu.
const navLinksLeft = [
  { label: 'Leistungen', href: '#leistungen' },
  { label: 'Über mich', href: '#ueber-mich' },
  { label: 'Ablauf', href: '#ablauf' }
]

const navLinksRight = [
  { label: 'Galerie', href: '#galerie' },
  { label: 'Einzugsgebiet', href: '#einzugsgebiet' }
]

const navLinks = [...navLinksLeft, ...navLinksRight]

const mobileMenuOpen = ref(false)

const { open: openWhatsappDialog } = useWhatsappDialog()
</script>

<template>
  <UApp>
    <!-- Navigation -->
    <header class="sticky top-0 z-50 backdrop-blur-sm bg-bg/90">
      <!-- Bar row: anchors the centred badge and the interrupted hairline -->
      <div class="relative">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 h-16">
            <!-- Left: nav links (desktop) / menu toggle (mobile) -->
            <nav class="hidden lg:flex items-center gap-6">
              <NuxtLink
                v-for="link in navLinksLeft"
                :key="link.href"
                :to="link.href"
                class="text-sm font-medium text-ink-soft transition-colors hover:text-accent"
              >
                {{ link.label }}
              </NuxtLink>
            </nav>
            <button
              class="lg:hidden justify-self-start p-2 rounded-lg text-accent"
              :aria-label="mobileMenuOpen ? 'Menü schließen' : 'Menü öffnen'"
              :aria-expanded="mobileMenuOpen"
              @click="mobileMenuOpen = !mobileMenuOpen"
            >
              <UIcon
                :name="mobileMenuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
                class="w-5 h-5"
              />
            </button>

            <!-- Centre: reserves the badge width so both sides stay clear of it -->
            <div
              class="w-32"
              aria-hidden="true"
            />

            <!-- Right: remaining links, phone, CTA (desktop) / call button (mobile) -->
            <div class="hidden lg:flex items-center justify-end gap-6">
              <NuxtLink
                v-for="link in navLinksRight"
                :key="link.href"
                :to="link.href"
                class="text-sm font-medium text-ink-soft transition-colors hover:text-accent"
              >
                {{ link.label }}
              </NuxtLink>
              <a
                :href="PHONE_HREF"
                class="hidden xl:inline text-sm font-medium text-ink-soft transition-colors hover:text-accent"
              >
                {{ PHONE_DISPLAY }}
              </a>
              <UButton
                to="#kontakt"
                size="sm"
                class="font-medium rounded-full bg-accent hover:bg-accent active:bg-accent text-accent-ink hover:opacity-90 transition-opacity"
              >
                Anfragen
              </UButton>
            </div>
            <a
              :href="WHATSAPP_HREF"
              target="_blank"
              rel="noopener noreferrer"
              class="lg:hidden justify-self-end p-2 rounded-lg text-accent"
              aria-label="Per WhatsApp schreiben"
              aria-haspopup="dialog"
              @click.prevent="openWhatsappDialog"
            >
              <UIcon
                name="i-simple-icons-whatsapp"
                class="w-5 h-5"
              />
            </a>
          </div>
        </div>

        <!-- Bottom hairline, interrupted where the semicircle attaches -->
        <div
          class="absolute inset-x-0 bottom-0 flex"
          aria-hidden="true"
        >
          <div class="flex-1 h-px bg-line" />
          <div class="w-32 shrink-0" />
          <div class="flex-1 h-px bg-line" />
        </div>

        <!-- Semicircle: radius 64px, continues the hairline around the badge -->
        <div
          class="pointer-events-none absolute left-1/2 top-full -translate-x-1/2 w-32 h-16 rounded-b-full border border-t-0 border-line backdrop-blur-sm bg-bg/90"
          aria-hidden="true"
        />

        <!-- Theme toggle: hangs below the bar, flush with the content edge -->
        <div class="absolute inset-x-0 top-full pointer-events-none">
          <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex justify-end">
            <ThemeToggle class="pointer-events-auto mt-3" />
          </div>
        </div>

        <!-- Logo: 96px, concentric with the semicircle -->
        <NuxtLink
          to="/"
          class="absolute left-1/2 bottom-0 z-10 -translate-x-1/2 translate-y-1/2 w-24 h-24 rounded-full flex items-center justify-center"
          aria-label="Stauder Gartenpflege – zur Startseite"
        >
          <img
            src="/img/logo.svg"
            alt="Stauder Gartenpflege"
            class="w-full h-full object-contain dark:hidden"
          >
          <!-- Dark mode: the logo shape as a mask, filled with the gold accent -->
          <span
            class="hidden dark:block w-full h-full bg-sun mask-[url(/img/logo.svg)] mask-contain mask-center mask-no-repeat"
            aria-hidden="true"
          />
        </NuxtLink>
      </div>

      <!-- Mobile menu: top padding clears the protruding badge -->
      <div
        v-if="mobileMenuOpen"
        class="lg:hidden border-b border-line bg-bg"
      >
        <div class="mx-auto max-w-6xl px-4 pt-20 pb-4 flex flex-col gap-3">
          <NuxtLink
            v-for="link in navLinks"
            :key="link.href"
            :to="link.href"
            class="text-sm font-medium py-2 text-ink-soft"
            @click="mobileMenuOpen = false"
          >
            {{ link.label }}
          </NuxtLink>
          <div class="pt-2 border-t border-line flex flex-col gap-2">
            <a
              :href="PHONE_HREF"
              class="text-sm font-medium text-ink-soft"
            >
              {{ PHONE_DISPLAY }}
            </a>
            <UButton
              to="#kontakt"
              size="sm"
              class="w-fit font-medium rounded-full bg-accent hover:bg-accent active:bg-accent text-accent-ink hover:opacity-90 transition-opacity"
              @click="mobileMenuOpen = false"
            >
              Anfragen
            </UButton>
          </div>
        </div>
      </div>
    </header>

    <UMain>
      <NuxtPage />
    </UMain>

    <WhatsappDialog />
  </UApp>
</template>
