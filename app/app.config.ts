export default defineAppConfig({
  ui: {
    colors: {
      primary: 'primary',
      neutral: 'stone'
    },
    prose: {
      p: {
        // Zeilenhöhe kommt aus der umgebenden Komponente, nicht aus Nuxt UI
        base: 'leading-[inherit] my-0'
      }
    }
  }
})
