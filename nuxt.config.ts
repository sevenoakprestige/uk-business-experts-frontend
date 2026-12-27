// https://nuxt.com/docs/api/configuration/nuxt-config
const defaultApiBase = process.env.NODE_ENV === 'production'
  ? 'https://admin2.ctpdemo.site/api/v1'
  : 'http://127.0.0.1:8000/api/v1'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  ssr: true,

  modules: ['@nuxtjs/tailwindcss'],

  css: ['~/assets/css/main.css'],

  runtimeConfig: {
    apiBase: process.env.NUXT_API_BASE || defaultApiBase,
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://www.ukbusinessexperts.com',
      apiBase: process.env.NUXT_PUBLIC_API_BASE || defaultApiBase,
      gaMeasurementId: process.env.NUXT_PUBLIC_GA_ID || ''
    }
  },

  app: {
    head: {
      htmlAttrs: { lang: 'en-GB' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      meta: [
        { name: 'theme-color', content: '#0A2240' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
        { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Geist:wght@400;500;600;700&family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap'
        }
      ]
    }
  },

  tailwindcss: {
    cssPath: '~/assets/css/main.css',
    configPath: 'tailwind.config.ts'
  }
})
