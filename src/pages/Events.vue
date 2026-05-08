<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { allEvents } from 'content-collections'
import { useSeo } from '@/composables/useSeo'
import { useCurrentLocale, useLocalePath, formatDate } from '@/lib/utils'

const { t } = useI18n()
const locale = useCurrentLocale()
const localePath = useLocalePath()

const events = computed(() =>
  allEvents
    .filter((e) => e.locale === locale.value)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()),
)

useSeo({
  title: () => `${t('nav.events')} — ${t('site.name')}`,
  description: () => t('events.subtitle'),
})
</script>

<template>
  <section class="mx-auto max-w-4xl px-4 py-16 sm:px-6">
    <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">{{ t('events.title') }}</h1>
    <p class="text-muted-foreground mt-4 text-lg">{{ t('events.subtitle') }}</p>

    <ul v-if="events.length" class="mt-12 space-y-4">
      <li v-for="event in events" :key="event.slug">
        <RouterLink
          :to="localePath(`/events/${event.slug}`)"
          class="border-border hover:bg-muted block rounded-lg border p-6 transition-colors"
        >
          <time
            :datetime="event.date"
            class="text-muted-foreground text-xs font-medium uppercase tracking-widest"
          >
            {{ formatDate(event.date, locale) }}
          </time>
          <h2 class="mt-2 text-xl font-semibold tracking-tight">{{ event.title }}</h2>
          <p v-if="event.description" class="text-muted-foreground mt-2">
            {{ event.description }}
          </p>
          <p v-if="event.location" class="text-muted-foreground mt-3 text-sm">
            {{ event.location }}
          </p>
        </RouterLink>
      </li>
    </ul>
    <p v-else class="text-muted-foreground mt-8">{{ t('events.empty') }}</p>
  </section>
</template>
