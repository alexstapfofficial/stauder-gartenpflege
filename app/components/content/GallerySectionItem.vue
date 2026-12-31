<script setup lang="ts">
import {
  GALLERY_SLIDER_DEFAULT,
  GALLERY_SLIDER_MAX,
  GALLERY_SLIDER_MIN
} from '~/constants/gallery'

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
const { progress, enabled, release } = useScrollWipe(item)

// Scroll drives the divider on phones; dragging takes over for good.
// Travel runs 0→100, the divider the other way: it starts on "Vorher" and
// wipes across to "Nachher" as the tile rises through the viewport.
const manual = ref(GALLERY_SLIDER_DEFAULT)
const sliderValue = computed(() =>
  enabled.value ? GALLERY_SLIDER_MAX - progress.value : manual.value
)

function positionFrom(event: MouseEvent | TouchEvent, container: HTMLElement): number {
  const rect = container.getBoundingClientRect()
  const clientX = 'touches' in event ? (event.touches[0]?.clientX ?? 0) : event.clientX
  const ratio = (clientX - rect.left) / rect.width
  return Math.min(GALLERY_SLIDER_MAX, Math.max(GALLERY_SLIDER_MIN, ratio * GALLERY_SLIDER_MAX))
}

function startDrag() {
  const container = item.value
  if (!container) return

  // Keep the divider where it is, then stop listening to scroll for this tile.
  manual.value = sliderValue.value
  release()

  const onMove = (moveEvent: MouseEvent | TouchEvent) => {
    manual.value = positionFrom(moveEvent, container)
  }

  const onUp = () => {
    window.removeEventListener('mousemove', onMove)
    window.removeEventListener('touchmove', onMove)
    window.removeEventListener('mouseup', onUp)
    window.removeEventListener('touchend', onUp)
  }

  window.addEventListener('mousemove', onMove)
  window.addEventListener('touchmove', onMove)
  window.addEventListener('mouseup', onUp)
  window.addEventListener('touchend', onUp)
}
</script>

<template>
  <div
    ref="item"
    data-gallery-item
    class="group relative aspect-4/5 rounded-card overflow-hidden select-none bg-line"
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
      :style="{ clipPath: `inset(0 ${100 - sliderValue}% 0 0)` }"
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

    <!-- Divider -->
    <div
      class="absolute inset-y-0 w-0.5 cursor-ew-resize z-10"
      :style="{ left: `${sliderValue}%`, backgroundColor: 'var(--color-cream)' }"
      @mousedown="startDrag"
      @touchstart.prevent="startDrag"
    >
      <div class="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full flex items-center justify-center shadow-md bg-cream">
        <UIcon
          name="i-lucide-chevrons-left-right"
          class="w-4 h-4 text-accent"
        />
      </div>
    </div>

    <!-- Labels -->
    <div class="absolute top-3 left-3 z-10">
      <span class="text-xs font-medium px-2 py-1 rounded-md bg-scrim/80 text-scrim-ink">
        Vorher
      </span>
    </div>
    <div class="absolute top-3 right-3 z-10">
      <span class="text-xs font-medium px-2 py-1 rounded-md bg-accent/80 text-accent-ink">
        Nachher
      </span>
    </div>

    <!-- Caption -->
    <div
      class="absolute bottom-0 inset-x-0 p-4 z-10"
      style="background: linear-gradient(to top, color-mix(in oklab, var(--color-scrim) 80%, transparent) 0%, transparent 100%);"
    >
      <p class="text-sm font-semibold font-display text-scrim-ink">
        {{ title }}
      </p>
      <p
        v-if="location"
        class="text-xs text-scrim-ink/70"
      >
        {{ location }}
      </p>
    </div>
  </div>
</template>
