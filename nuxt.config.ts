// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({

  modules: [
    '@nuxtjs/tailwindcss',
    '@nuxt/eslint',
    '@nuxt/icon',
    '@vueuse/nuxt',
    '@nuxt/test-utils/module',
  ],
  ssr: false,

  app: {
    baseURL: process.env.BASE_URL,
    head: {
      charset: 'utf-8',
      title: 'あつまれどうぶつの森の時計風オーバーレイ',
      meta: [
        { name: 'twitter:card', content: 'summary' },
        { name: 'twitter:site', content: '@ririo08' },
        {
          name: 'twitter:title',
          content: 'あつまれどうぶつの森の時計風オーバーレイ',
        },
        {
          name: 'twitter:description',
          content:
            'あつ森をプレイ中に出てくる左下の時計風のOBS向けオーバーレイです！',
        },
        {
          name: 'twitter:image',
          content:
            'https://ririo.dev/Atsumori-clock-Overlay/img/summary.jpg',
        },
      ],
    },
  },

  css: ['assets/style.scss'],
  spaLoadingTemplate: false,

  runtimeConfig: {
    public: {
      isDev: '',
    },
  },

  compatibilityDate: '2026-02-11',

  nitro: {
    prerender: {
      ignore: ['/compare', '/compare/**'],
    },
  },

  eslint: {
    config: {
      stylistic: true,
    },
  },

  icon: {
    clientBundle: {
      scan: true,
    },
  },
})
