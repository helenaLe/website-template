<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import { allEvents } from 'content-collections'
import { useSeo } from '@/composables/useSeo'
import { useCurrentLocale, useLocalePath, formatDate } from '@/lib/utils'
import { SITE_URL } from '@/lib/site'

const route = useRoute()
const { t } = useI18n()
const locale = useCurrentLocale()
const localePath = useLocalePath()

const event = computed(() => {
  const slug = route.params.slug as string
  return allEvents.find((e) => e.slug === slug && e.locale === locale.value)
})

useSeo({
  title: () => (event.value ? `${event.value.title} — ${t('site.name')}` : t('notFound.title')),
  description: () => event.value?.description ?? t('site.tagline'),
  type: 'article',
  noindex: !event.value,
})

const jsonLd = computed(() => {
  if (!event.value) return ''
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: event.value.title,
    startDate: event.value.date,
    eventStatus: 'https://schema.org/EventScheduled',
    url: `${SITE_URL}${route.path}`,
  }
  if (event.value.location) {
    data.location = { '@type': 'Place', name: event.value.location }
  }
  if (event.value.description) {
    data.description = event.value.description
  }
  return JSON.stringify(data)
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: () => jsonLd.value,
    },
  ],
})
</script>

<template>
  <article v-if="event" class="mx-auto max-w-3xl px-4 py-16 sm:px-6">
    <RouterLink
      :to="localePath('/events')"
      class="text-muted-foreground hover:text-foreground inline-block text-sm"
    >
      ← {{ t('nav.events') }}
    </RouterLink>
    <time
      :datetime="event.date"
      class="text-muted-foreground mt-8 block text-xs font-medium uppercase tracking-widest"
    >
      {{ formatDate(event.date, locale) }}
    </time>
    <h1 class="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{{ event.title }}</h1>
    <p v-if="event.location" class="text-muted-foreground mt-4 text-lg">{{ event.location }}</p>
    <div
      class="prose prose-neutral dark:prose-invert mt-8 max-w-none"
      v-html="event.html"
    ></div>
  </article>
  <section v-else class="mx-auto max-w-2xl px-4 py-24 sm:px-6">
    <h1 class="text-4xl font-bold tracking-tight">{{ t('notFound.title') }}</h1>
    <RouterLink
      :to="localePath('/events')"
      class="text-muted-foreground hover:text-foreground mt-6 inline-block"
    >
      ← {{ t('nav.events') }}
    </RouterLink>
  </section>
</template>
