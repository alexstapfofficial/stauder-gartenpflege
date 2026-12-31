<script setup lang="ts">
import type { Collections } from '@nuxt/content'

// Presentation only — the page component fetches via useLegalPage().
defineProps<{
  page: Collections['legal']
}>()
</script>

<template>
  <!-- lg:max-w-136: höchstens 75 Zeichen je Zeile, siehe docs/design-system.md -->
  <article class="hyphen-box mx-auto max-w-3xl lg:max-w-136 px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
    <NuxtLink
      to="/"
      class="eyebrow eyebrow-plain mb-7 transition-opacity hover:opacity-70"
    >
      Zurück zur Startseite
    </NuxtLink>

    <h1 class="display text-4xl lg:text-5xl text-ink mb-10">
      {{ page.title }}
    </h1>

    <div class="legal-prose">
      <!-- :prose="false" keeps the generated markup as authored; Nuxt UI's
           Prose components would restyle headings and drop their classes. -->
      <ContentRenderer
        :value="page"
        :prose="false"
      />
    </div>
  </article>
</template>

<style scoped>
/* Typography for the generated legal text. Plain CSS on the design tokens —
   Tailwind v4 scoped styles would need an @reference for @apply. */
.legal-prose {
  color: var(--color-ink-soft);
  font-size: 15px;
  line-height: 1.7;
}

.legal-prose :deep(h2) {
  font-family: var(--font-display);
  font-weight: 400;
  font-size: 28px;
  line-height: 1.15;
  letter-spacing: -0.02em;
  color: var(--color-ink);
  margin-top: 3rem;
  margin-bottom: 1rem;
  padding-top: 2rem;
  border-top: 1px solid var(--color-line);
}

.legal-prose :deep(h2:first-child) {
  margin-top: 0;
  padding-top: 0;
  border-top: 0;
}

.legal-prose :deep(h3) {
  font-family: var(--font-mono);
  font-size: 11px;
  text-transform: uppercase;
  letter-spacing: 0.15em;
  color: var(--color-accent);
  margin-top: 2rem;
  margin-bottom: 0.75rem;
}

.legal-prose :deep(p) {
  margin-bottom: 1rem;
}

.legal-prose :deep(ul) {
  margin-bottom: 1rem;
  padding-left: 1.1rem;
  list-style: disc;
}

.legal-prose :deep(li) {
  margin-bottom: 0.6rem;
}

.legal-prose :deep(strong) {
  font-weight: 600;
  color: var(--color-ink);
}

.legal-prose :deep(a) {
  color: var(--color-accent);
  text-decoration: underline;
  text-underline-offset: 2px;
  overflow-wrap: anywhere;
}

/* Table of contents: no bullets, tighter rhythm */
.legal-prose :deep(ul.index) {
  list-style: none;
  padding-left: 0;
  columns: 2;
  column-gap: 2rem;
}

.legal-prose :deep(ul.index li) {
  margin-bottom: 0.35rem;
  break-inside: avoid;
}

.legal-prose :deep(a.index-link) {
  text-decoration: none;
}

.legal-prose :deep(a.index-link:hover) {
  text-decoration: underline;
}

/* Summary blocks and glossary read as secondary material */
.legal-prose :deep(ul.m-elements),
.legal-prose :deep(ul.glossary) {
  font-size: 14px;
  background: var(--color-bg-soft);
  border-radius: var(--radius-card);
  padding: 1.1rem 1.1rem 1.1rem 2rem;
}

.legal-prose :deep(p.seal) {
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid var(--color-line);
  font-size: 13px;
  color: var(--color-muted);
}

@media (min-width: 1024px) {
  .legal-prose {
    font-size: 16px;
  }

  .legal-prose :deep(h2) {
    font-size: 32px;
  }
}

@media (max-width: 639px) {
  .legal-prose :deep(ul.index) {
    columns: 1;
  }
}
</style>
