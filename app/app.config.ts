export default defineAppConfig({
  ui: {
    colors: {
      primary: 'primary',
      neutral: 'stone'
    },
    button: {
      compoundVariants: [
        {
          // Nuxt UI tönt hier bei Tastaturfokus nur die Fläche; derselbe Rahmen wie bei gefüllten Buttons.
          // outline-solid hebt das focus:outline-none der Vorgabe auf.
          color: 'primary' as const,
          variant: 'ghost' as const,
          class: 'focus-visible:outline-solid focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'
        }
      ]
    },
    prose: {
      p: {
        // Zeilenhöhe kommt aus der umgebenden Komponente, nicht aus Nuxt UI
        base: 'leading-[inherit] my-0'
      }
    }
  }
})
