<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSeo } from '@/composables/useSeo'
import { useCurrentLocale } from '@/lib/utils'
import AboutDe from '@/content/pages/about.de.md'
import AboutEn from '@/content/pages/about.en.md'

const { t } = useI18n()
const locale = useCurrentLocale()
const Content = computed(() => (locale.value === 'de' ? AboutDe : AboutEn))

useSeo({
  title: () => `${t('nav.about')} — ${t('site.name')}`,
  description: () => t('site.tagline'),
})
</script>

<template>
  <article class="prose prose-neutral dark:prose-invert mx-auto max-w-3xl px-4 py-16 sm:px-6">
    <component :is="Content" />
  </article>
</template>
