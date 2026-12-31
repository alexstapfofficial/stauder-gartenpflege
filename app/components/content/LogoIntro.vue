<script setup lang="ts">
// Intro der Startseite: Das Logo wächst und wandert beim Scrollen in die
// Navigation. Gehört in content/index.md vor alle anderen Bausteine.
// Der Satz unter dem Namen kommt über den Slot #tagline.
import { GROWTH_MAP_SIZE } from '~/constants/logoIntro'

const NAME_LINES = ['Stauder', 'Gartenpflege'] as const

const section = ref<HTMLElement | null>(null)
const pin = ref<HTMLElement | null>(null)
const slot = ref<HTMLElement | null>(null)
const nameBox = ref<HTMLElement | null>(null)
const canvas = ref<HTMLCanvasElement | null>(null)

const { phase } = useLogoIntro()
const { grown, named, start: startGrowth, accelerate } = useLogoGrowth(canvas)
const { fit } = useFittedLines(nameBox)
const { logoStyle, textStyle, arrowStyle, start: startDocking, layout, scrollToContent } = useLogoDocking(
  { section, pin, slot },
  { grown, onScrollStart: accelerate, beforeLayout: fit }
)

useLogoIntroStart(() => {
  startDocking()
  startGrowth()
  // Schrift gezielt anfordern: Der Name ist noch unsichtbar.
  const line = nameBox.value?.firstElementChild
  if (line) {
    document.fonts.load(`1em ${getComputedStyle(line).fontFamily}`, NAME_LINES.join('')).then(layout, layout)
  }
})
</script>

<template>
  <!-- Wanderndes Logo: liegt über der Seite, übergibt am Ende an die Navigation -->
  <div
    v-if="phase !== 'done'"
    class="logo-intro-traveller fixed left-0 top-0 z-[51] origin-top-left pointer-events-none will-change-transform"
    :style="logoStyle"
    aria-hidden="true"
  >
    <canvas
      ref="canvas"
      :width="GROWTH_MAP_SIZE"
      :height="GROWTH_MAP_SIZE"
      class="absolute inset-0 w-full h-full"
      :class="{ invisible: grown }"
    />
    <div
      class="absolute inset-0"
      :class="{ invisible: !grown }"
    >
      <LogoMark />
    </div>
  </div>

  <!-- -mt-16: beginnt unter der Navigationsleiste, ganz oben am Bildschirm -->
  <section
    v-if="phase !== 'done'"
    ref="section"
    class="logo-intro track -mt-16"
    aria-label="Stauder Gartenpflege"
  >
    <div
      ref="pin"
      class="pin sticky top-0 flex flex-col items-center justify-center overflow-hidden bg-bg px-5"
    >
      <div
        ref="slot"
        class="logo-slot aspect-square"
        aria-hidden="true"
      />

      <div
        class="flex-none mt-6 flex flex-col items-center text-center"
        :class="{ 'is-named': named }"
        :style="textStyle"
      >
        <!-- Bewusst keine Überschrift: Das h1 gehört dem Hero -->
        <p
          ref="nameBox"
          class="name font-display text-ink text-left whitespace-nowrap"
        >
          <span
            v-for="line in NAME_LINES"
            :key="line"
            class="name-line reveal block"
          >{{ line }}</span>
        </p>
        <div class="tagline reveal text-ink-soft">
          <slot name="tagline" />
        </div>
        <div>
          <AppointmentCta />
        </div>
      </div>

      <button
        type="button"
        class="arrow absolute bottom-3.5 left-1/2 -ml-[22px] w-11 h-11 flex items-center justify-center text-accent"
        :style="arrowStyle"
        aria-label="Nach unten scrollen"
        @click="scrollToContent"
      >
        <UIcon
          name="i-lucide-arrow-down"
          class="arrow-icon w-6 h-6"
        />
      </button>
    </div>
  </section>
</template>

<style scoped>
/* Scrollstrecke: Der folgende Abschnitt schiebt sich schon über das Ende */
.track {
  height: 190vh;
  height: 190svh;
  margin-bottom: -50vh;
  margin-bottom: -50svh;
}

.pin {
  height: 100vh;
  height: 100svh;
  padding-top: 76px;
  padding-bottom: 84px;
}

/* Nimmt den Platz, den Name und Button übrig lassen */
.logo-slot {
  flex: 0 1 min(80vw, 560px);
  min-height: 0;
}

.name {
  --name-width: min(78vw, 43vh, 470px);
  --name-width: min(78vw, 43svh, 470px);
  width: var(--name-width);
}

/* Schriftgrößen für Instrument Serif, damit der Button von Anfang an richtig
   steht. useFittedLines misst nach und setzt die genauen Werte. */
.name-line {
  width: 100%;
  font-size: calc(var(--name-width) * 0.383);
  line-height: 0.86;
  /* Ohne Runden der Buchstabenabstände, sonst weichen die Zeilen voneinander ab */
  text-rendering: geometricPrecision;
}

.name-line + .name-line {
  font-size: calc(var(--name-width) * 0.2326);
  line-height: 1.12;
}

.tagline {
  margin: 12px 0 24px;
  font-size: clamp(16px, 1.6vw, 20px);
  line-height: 1.6;
}

/* Einblenden nur über die Deckkraft, nacheinander */
.reveal {
  opacity: 0;
}

.is-named .reveal {
  opacity: 1;
  transition: opacity 2s cubic-bezier(.4, 0, .3, 1);
}

.is-named .name-line + .name-line {
  transition-delay: 0.45s;
}

.is-named .tagline {
  transition-delay: 1.1s;
}

.arrow-icon {
  animation: nudge 1.9s ease-in-out infinite;
}

@keyframes nudge {
  50% { transform: translateY(7px); }
}

@media (prefers-reduced-motion: reduce) {
  .arrow-icon {
    animation: none;
  }
}

@media (min-width: 1024px) and (max-height: 760px) {
  .tagline {
    margin: 6px 0 16px;
  }
}

/* Handy im Querformat: Platz für das Logo statt für den Pfeil */
@media (max-height: 480px) {
  .pin {
    padding-top: 68px;
    padding-bottom: 16px;
  }

  .tagline {
    margin: 4px 0 10px;
  }

  .arrow {
    display: none;
  }
}
</style>
