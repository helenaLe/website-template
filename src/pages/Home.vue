<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { useSeo } from '@/composables/useSeo'

const { t } = useI18n()

useSeo({
  title: () => `${t('site.name')} — ${t('home.hero.title')}`,
  description: () => t('site.tagline'),
})
</script>

<template>
  <section class="mx-auto flex max-w-4xl flex-col items-start gap-6 px-4 py-24 sm:px-6 sm:py-32">
    <span class="text-muted-foreground text-xs font-medium uppercase tracking-widest">
      {{ t('home.hero.eyebrow') }}
    </span>
    <h1 class="text-4xl font-bold tracking-tight sm:text-6xl">
      {{ t('home.hero.title') }}
    </h1>
    <p class="text-muted-foreground max-w-2xl text-lg sm:text-xl">
      {{ t('home.hero.subtitle') }}
    </p>
    <button
      type="button"
      class="bg-foreground text-background rounded-md px-5 py-3 text-sm font-medium transition-opacity hover:opacity-90"
    >
      {{ t('home.hero.cta') }}
    </button>
  </section>
</template>
