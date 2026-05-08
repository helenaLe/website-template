import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useHead } from '@unhead/vue'
import { SITE_URL } from '@/lib/site'

export interface SeoOptions {
  title: () => string
  description: () => string
  image?: () => string
  type?: 'website' | 'article'
  noindex?: boolean
}

export function useSeo(opts: SeoOptions) {
  const route = useRoute()
  const url = computed(() => `${SITE_URL}${route.path}`)
  const image = computed(() => opts.image?.() ?? `${SITE_URL}/og-default.png`)

  useHead({
    title: () => opts.title(),
    meta: [
      { name: 'description', content: () => opts.description() },
      { property: 'og:title', content: () => opts.title() },
      { property: 'og:description', content: () => opts.description() },
      { property: 'og:type', content: opts.type ?? 'website' },
      { property: 'og:url', content: () => url.value },
      { property: 'og:image', content: () => image.value },
      { name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:title', content: () => opts.title() },
      { name: 'twitter:description', content: () => opts.description() },
      { name: 'twitter:image', content: () => image.value },
      ...(opts.noindex ? [{ name: 'robots', content: 'noindex' }] : []),
    ],
    link: [{ rel: 'canonical', href: () => url.value }],
  })
}
