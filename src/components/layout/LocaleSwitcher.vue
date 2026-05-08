<script setup lang="ts">
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { LOCALE_LABELS, SUPPORTED_LOCALES, type Locale } from '@/i18n'

const route = useRoute()
const router = useRouter()
const { locale, t } = useI18n()

const current = computed(() => locale.value as Locale)

function switchTo(target: Locale) {
  if (target === current.value) return
  const segments = route.path.split('/').filter(Boolean)
  if (segments.length > 0 && (SUPPORTED_LOCALES as readonly string[]).includes(segments[0])) {
    segments[0] = target
  } else {
    segments.unshift(target)
  }
  router.push('/' + segments.join('/'))
}
</script>

<template>
  <div class="flex items-center gap-1" role="group" :aria-label="t('locale.switcher')">
    <button
      v-for="loc in SUPPORTED_LOCALES"
      :key="loc"
      type="button"
      :aria-pressed="loc === current"
      :aria-label="LOCALE_LABELS[loc]"
      class="rounded px-2 py-1 text-xs font-medium uppercase tracking-wide transition-colors"
      :class="
        loc === current
          ? 'bg-foreground text-background'
          : 'text-muted-foreground hover:text-foreground'
      "
      @click="switchTo(loc)"
    >
      {{ loc }}
    </button>
  </div>
</template>
