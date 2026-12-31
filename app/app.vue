<script setup lang="ts">
import { PHONE_DISPLAY, PHONE_HREF, WHATSAPP_HREF } from '~/constants/contact'
import { CONTACT_HASH, MOBILE_MENU_ID, NAV_LINKS, NAV_LINKS_LEFT, NAV_LINKS_RIGHT } from '~/constants/navigation'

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

const sectionLink = useSectionLink()

const menuToggle = ref<HTMLElement | null>(null)
const { isOpen: menuOpen, toggle: toggleMenu, close: closeMenu } = useMobileMenu(menuToggle)

const { open: openWhatsappDialog } = useWhatsappDialog()
</script>

<template>
  <UApp>
    <!-- Navigation -->
    <!-- site-*: Haken für das Logo-Intro, siehe logo-intro.css -->
    <!-- Klicks in Leiste und Inhalt schließen das Menü. Kein Listener am
         document: Safari auf iOS meldet dort Klicks auf freie Flächen nicht. -->
    <header
      class="site-header sticky top-0 z-50 flex flex-col backdrop-blur-sm bg-bg/90"
      :data-menu-open="menuOpen || undefined"
      @click="closeMenu"
    >
      <!-- Menu toggle and menu come first so that Tab leads from one straight
           into the other; order-* puts the bar back on top. -->
      <div class="lg:hidden absolute z-10 top-0 left-4 sm:left-6 h-16 flex items-center">
        <button
          ref="menuToggle"
          type="button"
          class="p-2 rounded-lg text-accent"
          :aria-label="menuOpen ? 'Menü schließen' : 'Menü öffnen'"
          :aria-expanded="menuOpen"
          :aria-controls="MOBILE_MENU_ID"
          @click.stop="toggleMenu"
        >
          <UIcon
            :name="menuOpen ? 'i-lucide-x' : 'i-lucide-menu'"
            class="w-5 h-5"
          />
        </button>
      </div>

      <!-- Mobile menu: top padding clears the protruding badge, the entries
           below it scroll when the screen is too low -->
      <nav
        v-if="menuOpen"
        :id="MOBILE_MENU_ID"
        aria-label="Hauptmenü"
        class="lg:hidden order-2 flex flex-col max-h-[calc(100dvh-4rem)] pt-19 border-b border-line bg-bg"
        @click.stop
      >
        <!-- tabindex: Firefox macht scrollbare Bereiche sonst zum Tab-Halt -->
        <div
          class="min-h-0 overflow-y-auto overscroll-contain px-4 pt-1 pb-4 flex flex-col gap-3"
          tabindex="-1"
        >
          <NuxtLink
            v-for="link in NAV_LINKS"
            :key="link.hash"
            :to="sectionLink(link.hash)"
            class="text-sm font-medium py-2 text-ink-soft"
            @click="closeMenu"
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
              :to="sectionLink(CONTACT_HASH)"
              size="sm"
              class="w-fit font-medium rounded-full bg-accent hover:bg-accent active:bg-accent text-accent-ink hover:opacity-90 transition-opacity"
              @click="closeMenu"
            >
              Anfragen
            </UButton>
          </div>
        </div>
      </nav>

      <!-- Bar row: anchors the centred badge and the interrupted hairline -->
      <div class="relative order-1">
        <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div class="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-4 h-16">
            <!-- Left: nav links (desktop); the menu toggle sits here on mobile -->
            <nav class="hidden lg:flex items-center gap-6">
              <NuxtLink
                v-for="link in NAV_LINKS_LEFT"
                :key="link.hash"
                :to="sectionLink(link.hash)"
                class="text-sm font-medium text-ink-soft transition-colors hover:text-accent"
              >
                {{ link.label }}
              </NuxtLink>
            </nav>

            <!-- Centre: reserves the badge width so both sides stay clear of it -->
            <div
              class="w-32 col-start-2"
              aria-hidden="true"
            />

            <!-- Right: remaining links, phone, CTA (desktop) / call button (mobile) -->
            <div class="hidden lg:flex items-center justify-end gap-6">
              <NuxtLink
                v-for="link in NAV_LINKS_RIGHT"
                :key="link.hash"
                :to="sectionLink(link.hash)"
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
                :to="sectionLink(CONTACT_HASH)"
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
          class="site-hairline absolute inset-x-0 bottom-0 flex"
          aria-hidden="true"
        >
          <div class="flex-1 h-px bg-line" />
          <div class="w-32 shrink-0" />
          <div class="flex-1 h-px bg-line" />
        </div>

        <!-- Semicircle: radius 64px, continues the hairline around the badge -->
        <div
          class="site-cup pointer-events-none absolute left-1/2 top-full -translate-x-1/2 w-32 h-16 rounded-b-full border border-t-0 border-line backdrop-blur-sm bg-bg/90"
          aria-hidden="true"
        />

        <!-- Theme toggle: hangs below the bar, flush with the content edge -->
        <div class="absolute inset-x-0 top-full pointer-events-none">
          <div class="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex justify-end">
            <ThemeToggle
              class="pointer-events-auto mt-3"
              @click.stop
            />
          </div>
        </div>

        <!-- Logo: 96px, concentric with the semicircle -->
        <NuxtLink
          to="/"
          class="site-logo absolute left-1/2 bottom-0 z-10 -translate-x-1/2 translate-y-1/2 w-24 h-24 rounded-full flex items-center justify-center"
          aria-label="Stauder Gartenpflege – zur Startseite"
        >
          <LogoMark alt="Stauder Gartenpflege" />
        </NuxtLink>
      </div>
    </header>

    <UMain @click="closeMenu">
      <NuxtPage />
    </UMain>

    <WhatsappDialog />
  </UApp>
</template>
