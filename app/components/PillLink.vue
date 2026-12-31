<script setup lang="ts">
/**
 * Link in Form eines runden Buttons. Ersetzt UButton auf der Startseite: Der
 * bringt für reine Links die Varianten-Logik von Nuxt UI samt tailwind-merge
 * mit, die sonst schon beim Laden übertragen und ausgeführt würde.
 */
withDefaults(defineProps<{
  to: string
  size?: 'sm' | 'lg'
  variant?: 'solid' | 'outline'
}>(), {
  size: 'lg',
  variant: 'solid'
})

const SIZES = {
  sm: 'px-2.5 py-1.5 text-xs gap-1.5',
  lg: 'px-6 py-2 text-sm gap-2'
} as const

const VARIANTS = {
  solid: 'bg-accent text-accent-ink hover:opacity-90 transition-opacity focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
  outline: 'border-[1.5px] border-accent text-accent hover:bg-accent/8 active:bg-primary/10 transition-colors focus:outline-none focus-visible:bg-primary/10'
} as const
</script>

<template>
  <NuxtLink
    :to="to"
    class="inline-flex items-center rounded-full font-medium"
    :class="[SIZES[size], VARIANTS[variant]]"
  >
    <slot />
  </NuxtLink>
</template>
