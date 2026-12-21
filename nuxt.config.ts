// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2026-10-26',
  devtools: { enabled: true },
  modules: [
    '@nuxtjs/tailwindcss',
    '@vueuse/motion/nuxt',
    'nuxt-booster'
  ],
  css: ['~/assets/css/main.css'],
  image: {
    dir: 'assets',
    domains: [
      'https://apis.adsmarchglobal.com', 
    ]
  },
  booster: {
    lazyOffset: {
      component: '0%',
      asset: '300px'
    }
  },
  app: {
    head: {
      link: [
        { rel: 'icon', type: 'image/png', href: '/head-icon.png' }
      ]
    }
  }
})
