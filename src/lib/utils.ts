import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { useI18n } from 'vue-i18n'
import { computed } from 'vue'
import type { Locale } from '@/i18n'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function useLocalePath() {
  const { locale } = useI18n()
  return (path: string) => {
    const clean = path.startsWith('/') ? path.slice(1) : path
    return clean ? `/${locale.value}/${clean}` : `/${locale.value}`
  }
}

export function useCurrentLocale() {
  const { locale } = useI18n()
  return computed(() => locale.value as Locale)
}

export function formatDate(iso: string, locale: Locale) {
  const tag = locale === 'de' ? 'de-DE' : 'en-US'
  return new Intl.DateTimeFormat(tag, { dateStyle: 'long' }).format(new Date(iso))
}
