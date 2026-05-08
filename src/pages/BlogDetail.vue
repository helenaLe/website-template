<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink, useRoute } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useHead } from '@unhead/vue'
import { allPosts } from 'content-collections'
import { useSeo } from '@/composables/useSeo'
import { useCurrentLocale, useLocalePath, formatDate } from '@/lib/utils'
import { SITE_URL } from '@/lib/site'
import Gallery from '@/components/Gallery.vue'

const route = useRoute()
const { t } = useI18n()
const locale = useCurrentLocale()
const localePath = useLocalePath()

const post = computed(() => {
  const slug = route.params.slug as string
  return allPosts.find((p) => p.slug === slug && p.locale === locale.value)
})

useSeo({
  title: () => (post.value ? `${post.value.title} — ${t('site.name')}` : t('notFound.title')),
  description: () => post.value?.excerpt ?? t('site.tagline'),
  type: 'article',
  noindex: !post.value,
})

const jsonLd = computed(() => {
  if (!post.value) return ''
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.value.title,
    datePublished: post.value.date,
    inLanguage: post.value.locale,
    url: `${SITE_URL}${route.path}`,
  }
  if (post.value.excerpt) data.description = post.value.excerpt
  if (post.value.author) data.author = { '@type': 'Person', name: post.value.author }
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
  <article v-if="post" class="mx-auto max-w-3xl px-4 py-16 sm:px-6">
    <RouterLink
      :to="localePath('/blog')"
      class="text-muted-foreground hover:text-foreground inline-block text-sm"
    >
      ← {{ t('nav.blog') }}
    </RouterLink>

    <header class="mt-8">
      <time
        :datetime="post.date"
        class="text-muted-foreground text-xs font-medium uppercase tracking-widest"
      >
        {{ formatDate(post.date, locale) }}
      </time>
      <h1 class="mt-2 text-4xl font-bold tracking-tight sm:text-5xl">{{ post.title }}</h1>
      <p v-if="post.excerpt" class="text-muted-foreground mt-4 text-lg">{{ post.excerpt }}</p>
      <div class="text-muted-foreground mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm">
        <span v-if="post.author">{{ post.author }}</span>
        <ul v-if="post.tags?.length" class="flex flex-wrap gap-2">
          <li
            v-for="tag in post.tags"
            :key="tag"
            class="border-border rounded-full border px-2.5 py-0.5 text-xs"
          >
            {{ tag }}
          </li>
        </ul>
      </div>
    </header>

    <div
      class="prose prose-neutral dark:prose-invert mt-10 max-w-none"
      v-html="post.html"
    ></div>

    <Gallery
      v-if="post.gallery?.length"
      :images="post.gallery"
      class="mt-12"
    />
  </article>

  <section v-else class="mx-auto max-w-2xl px-4 py-24 sm:px-6">
    <h1 class="text-4xl font-bold tracking-tight">{{ t('notFound.title') }}</h1>
    <RouterLink
      :to="localePath('/blog')"
      class="text-muted-foreground hover:text-foreground mt-6 inline-block"
    >
      ← {{ t('nav.blog') }}
    </RouterLink>
  </section>
</template>
