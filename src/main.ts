import { ViteSSG } from 'vite-ssg'
import { createI18n } from 'vue-i18n'
import messages from '@intlify/unplugin-vue-i18n/messages'
import App from './App.vue'
import { routes } from './router'
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale } from './i18n'
import './style.css'

export const createApp = ViteSSG(App, { routes }, ({ app, router }) => {
  const i18n = createI18n({
    legacy: false,
    locale: DEFAULT_LOCALE,
    fallbackLocale: DEFAULT_LOCALE,
    messages: messages as Record<Locale, Record<string, string>>,
  })
  app.use(i18n)

  router.beforeEach((to) => {
    const locale = to.params.locale as Locale | undefined
    if (locale && (SUPPORTED_LOCALES as readonly string[]).includes(locale)) {
      i18n.global.locale.value = locale
      if (typeof document !== 'undefined') {
        document.documentElement.lang = locale
      }
    }
  })
})
