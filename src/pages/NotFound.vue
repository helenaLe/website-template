<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useSeo } from '@/composables/useSeo'
import { useLocalePath } from '@/lib/utils'

const { t } = useI18n()
const localePath = useLocalePath()

useSeo({
  title: () => `404 — ${t('notFound.title')}`,
  description: () => t('notFound.subtitle'),
  noindex: true,
})
</script>

<template>
  <section class="mx-auto flex max-w-2xl flex-col items-start gap-6 px-4 py-24 sm:px-6 sm:py-32">
    <span class="text-muted-foreground text-xs font-medium uppercase tracking-widest">404</span>
    <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">{{ t('notFound.title') }}</h1>
    <p class="text-muted-foreground text-lg">{{ t('notFound.subtitle') }}</p>
    <RouterLink
      :to="localePath('/')"
      class="bg-foreground text-background rounded-md px-5 py-3 text-sm font-medium hover:opacity-90"
    >
      {{ t('notFound.backHome') }}
    </RouterLink>
  </section>
</template>
