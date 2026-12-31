<script setup lang="ts">
import { GALLERY_SLIDER_MAX, GALLERY_SLIDER_MIN } from '~/constants/gallery'

withDefaults(defineProps<{
  title: string
  location?: string
  beforeSrc: string
  afterSrc: string
  beforeAlt: string
  afterAlt: string
}>(), {
  location: ''
})

const item = ref<HTMLElement | null>(null)
const { value, startDrag, drag, endDrag, jumpTo, onKeydown } = useCompareSlider(item)
</script>

<template>
  <div
    ref="item"
    data-gallery-item
    class="group relative aspect-4/5 rounded-card overflow-hidden select-none bg-line has-[[role=slider]:focus-visible]:outline-3 has-[[role=slider]:focus-visible]:outline-offset-3 has-[[role=slider]:focus-visible]:outline-accent"
    @click="jumpTo"
    @dragstart.prevent
  >
    <!-- After image: base layer, visible right of the divider ("Nachher" label) -->
    <NuxtImg
      :src="afterSrc"
      :alt="afterAlt"
      format="webp"
      quality="70"
      width="800"
      height="1000"
      sizes="100vw sm:50vw lg:532px"
      class="absolute inset-0 w-full h-full object-cover"
      loading="lazy"
    />

    <!-- Before image: clipped to the left of the divider ("Vorher" label) -->
    <div
      class="absolute inset-0 overflow-hidden"
      :style="{ clipPath: `inset(0 ${100 - value}% 0 0)` }"
    >
      <NuxtImg
        :src="beforeSrc"
        :alt="beforeAlt"
        format="webp"
        quality="70"
        width="800"
        height="1000"
        sizes="100vw sm:50vw lg:532px"
        class="absolute inset-0 w-full h-full object-cover"
        loading="lazy"
      />
    </div>

    <!-- Divider: the focus ring sits on the tile, the line may be at its edge -->
    <div
      role="slider"
      tabindex="0"
      :aria-label="`Vorher-Nachher-Regler: ${title}`"
      aria-orientation="horizontal"
      :aria-valuemin="GALLERY_SLIDER_MIN"
      :aria-valuemax="GALLERY_SLIDER_MAX"
      :aria-valuenow="Math.round(value)"
      :aria-valuetext="`${Math.round(value)} % Vorher`"
      class="absolute inset-y-0 w-0.5 cursor-ew-resize z-10 touch-none outline-none pointer-fine:before:absolute pointer-fine:before:inset-y-0 pointer-fine:before:-inset-x-2"
      :style="{ left: `${value}%`, backgroundColor: 'var(--color-cream)' }"
      @pointerdown="startDrag"
      @pointermove="drag"
      @pointerup="endDrag"
      @pointercancel="endDrag"
      @lostpointercapture="endDrag"
      @keydown="onKeydown"
    >
      <div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center shadow-md bg-cream">
        <UIcon
          name="i-lucide-chevrons-left-right"
          class="w-4 h-4 text-accent"
        />
      </div>
    </div>

    <!-- Labels and caption let the pointer through to the divider and image -->
    <div class="absolute top-3 left-3 z-10 pointer-events-none">
      <span class="text-xs font-medium px-2 py-1 rounded-md bg-scrim/80 text-scrim-ink">
        Vorher
      </span>
    </div>
    <div class="absolute top-3 right-3 z-10 pointer-events-none">
      <span class="text-xs font-medium px-2 py-1 rounded-md bg-accent/80 text-accent-ink">
        Nachher
      </span>
    </div>

    <!-- Caption: the scrim fades in above the text and is constant behind it (contrast 4.5) -->
    <div class="absolute bottom-0 inset-x-0 px-4 pb-4 pt-10 z-10 pointer-events-none bg-linear-to-b from-transparent to-scrim/75 to-[2.5rem]">
      <p class="text-sm font-semibold font-display text-scrim-ink">
        {{ title }}
      </p>
      <p
        v-if="location"
        class="text-xs text-scrim-ink/85"
      >
        {{ location }}
      </p>
    </div>
  </div>
</template>
