// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxt/image'
  ],

  devtools: {
    enabled: true
  },

  app: {
    head: {
      meta: [
        { name: 'color-scheme', content: 'light dark' }
      ]
    }
  },

  css: ['~/assets/css/main.css'],

  routeRules: {
    '/': { prerender: true },
    '/datenschutz': { prerender: true },
    '/impressum': { prerender: true }
  },

  features: {
    inlineStyles: true
  },

  compatibilityDate: '2025-01-15',

  vite: {
    build: {
      modulePreload: {
        resolveDependencies: (_filename, deps) => {
          return deps.filter(dep => !dep.includes('sqlite'))
        }
      }
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  // @nuxt/fonts wird von Nuxt UI registriert; die Zuweisung erfolgt über --font-* in main.css
  fonts: {
    provider: 'google',
    defaults: {
      subsets: ['latin', 'latin-ext']
    },
    families: [
      { name: 'Geist', weights: ['400 700'], styles: ['normal'] },
      { name: 'Instrument Serif', weights: [400], styles: ['normal', 'italic'] },
      { name: 'Fraunces', weights: [600], styles: ['normal'] },
      { name: 'Great Vibes', weights: [400], styles: ['normal'] }
    ]
  },

  // Ohne simple-icons (5 MB): Das einzige genutzte Logo steht in constants/icons.ts,
  // und mit der Sammlung braucht der Build mehr als 3 GB Arbeitsspeicher.
  icon: {
    serverBundle: {
      collections: ['lucide']
    }
  },

  image: {
    screens: {
      xs: 320,
      sm: 480,
      md: 640,
      lg: 800,
      xl: 1200
    },
    quality: 70
  }
})
