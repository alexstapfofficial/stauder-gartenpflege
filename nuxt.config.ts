// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxt/image',
    '@nuxtjs/google-fonts'
  ],

  app: {
    head: {
      meta: [
        { name: 'color-scheme', content: 'light dark' }
      ]
    }
  },

  devtools: {
    enabled: true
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

  // @nuxt/fonts wird von Nuxt UI registriert; die Zuweisung erfolgt über --font-sans in main.css
  fonts: {
    families: [
      {
        name: 'Geist',
        provider: 'google',
        weights: ['400 700'],
        styles: ['normal'],
        subsets: ['latin', 'latin-ext']
      }
    ]
  },

  googleFonts: {
    families: {
      Fraunces: {
        wght: '100..900',
        ital: '100..900'
      },
      'Instrument Serif': {
        wght: '400',
        ital: '400'
      },
      'Great Vibes': {
        wght: '400'
      }
    },
    display: 'swap',
    preload: false,
    preconnect: false,
    download: true,
    inject: true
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
  },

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
  }
})
