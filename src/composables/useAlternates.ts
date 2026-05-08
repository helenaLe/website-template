import { useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import { DEFAULT_LOCALE, SUPPORTED_LOCALES, type Locale } from '@/i18n'
import { SITE_URL } from '@/lib/site'

export function useAlternates() {
  const route = useRoute()
  const { locale } = useI18n()

  useHead({
    htmlAttrs: { lang: () => locale.value },
    link: () => {
      const segments = route.path.split('/').filter(Boolean)
      const isLocalePrefixed =
        segments.length > 0 && (SUPPORTED_LOCALES as readonly string[]).includes(segments[0])
      const tail = isLocalePrefixed ? segments.slice(1).join('/') : segments.join('/')
      const suffix = tail ? `/${tail}` : ''

      const links: Array<{ rel: string; hreflang: string; href: string }> = (
        SUPPORTED_LOCALES as readonly Locale[]
      ).map((loc) => ({
        rel: 'alternate',
        hreflang: loc,
        href: `${SITE_URL}/${loc}${suffix}`,
      }))
      links.push({
        rel: 'alternate',
        hreflang: 'x-default',
        href: `${SITE_URL}/${DEFAULT_LOCALE}${suffix}`,
      })
      return links
    },
  })
}
