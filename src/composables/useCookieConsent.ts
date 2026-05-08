import { ref, computed, onMounted } from 'vue'

const STORAGE_KEY = 'cookie-consent'
type ConsentValue = 'accepted' | 'declined' | null

const consent = ref<ConsentValue>(null)
const hydrated = ref(false)

function read(): ConsentValue {
  if (typeof window === 'undefined') return null
  const v = window.localStorage.getItem(STORAGE_KEY)
  return v === 'accepted' || v === 'declined' ? v : null
}

export function useCookieConsent() {
  onMounted(() => {
    consent.value = read()
    hydrated.value = true
  })

  return {
    consent: computed(() => consent.value),
    accepted: computed(() => consent.value === 'accepted'),
    needsDecision: computed(() => hydrated.value && consent.value === null),
    accept() {
      consent.value = 'accepted'
      window.localStorage.setItem(STORAGE_KEY, 'accepted')
    },
    decline() {
      consent.value = 'declined'
      window.localStorage.setItem(STORAGE_KEY, 'declined')
    },
    reset() {
      consent.value = null
      window.localStorage.removeItem(STORAGE_KEY)
    },
  }
}
