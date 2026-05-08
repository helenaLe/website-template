import { useHead } from '@unhead/vue'

const PLAUSIBLE_DOMAIN = import.meta.env.VITE_PLAUSIBLE_DOMAIN as string | undefined
const PLAUSIBLE_HOST =
  (import.meta.env.VITE_PLAUSIBLE_HOST as string | undefined) || 'https://plausible.io'

export function useAnalytics() {
  if (!PLAUSIBLE_DOMAIN) return
  useHead({
    script: [
      {
        defer: true,
        'data-domain': PLAUSIBLE_DOMAIN,
        src: `${PLAUSIBLE_HOST.replace(/\/$/, '')}/js/script.js`,
      },
    ],
  })
}
