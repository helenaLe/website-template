<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import { useSeo } from '@/composables/useSeo'
import { useCurrentLocale } from '@/lib/utils'
import PrivacyDe from '@/content/pages/privacy.de.md'
import PrivacyEn from '@/content/pages/privacy.en.md'

const { t } = useI18n()
const locale = useCurrentLocale()
const Content = computed(() => (locale.value === 'de' ? PrivacyDe : PrivacyEn))

useSeo({
  title: () => `${t('footer.privacy')} — ${t('site.name')}`,
  description: () => t('footer.privacy'),
})
</script>

<template>
  <article class="prose prose-neutral dark:prose-invert mx-auto max-w-3xl px-4 py-16 sm:px-6">
    <component :is="Content" />
  </article>
</template>
