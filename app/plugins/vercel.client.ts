import { inject } from '@vercel/analytics'
import { injectSpeedInsights } from '@vercel/speed-insights'

export default defineNuxtPlugin(() => {
  // Erst nach der Hydration, damit die Messung den Seitenaufbau nicht bremst
  onNuxtReady(() => {
    inject()
    injectSpeedInsights()
  })
})
