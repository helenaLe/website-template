<script setup lang="ts">
import { computed } from 'vue'
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { allPosts } from 'content-collections'
import { useSeo } from '@/composables/useSeo'
import { useCurrentLocale, useLocalePath, formatDate } from '@/lib/utils'

const { t } = useI18n()
const locale = useCurrentLocale()
const localePath = useLocalePath()

const posts = computed(() =>
  allPosts
    .filter((p) => p.locale === locale.value)
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()),
)

useSeo({
  title: () => `${t('nav.blog')} — ${t('site.name')}`,
  description: () => t('blog.subtitle'),
})
</script>

<template>
  <section class="mx-auto max-w-4xl px-4 py-16 sm:px-6">
    <h1 class="text-4xl font-bold tracking-tight sm:text-5xl">{{ t('blog.title') }}</h1>
    <p class="text-muted-foreground mt-4 text-lg">{{ t('blog.subtitle') }}</p>

    <ul v-if="posts.length" class="mt-12 space-y-8">
      <li v-for="post in posts" :key="post.slug" class="border-border border-b pb-8 last:border-0">
        <RouterLink
          :to="localePath(`/blog/${post.slug}`)"
          class="group block focus:outline-none"
        >
          <time
            :datetime="post.date"
            class="text-muted-foreground text-xs font-medium uppercase tracking-widest"
          >
            {{ formatDate(post.date, locale) }}
          </time>
          <h2
            class="mt-2 text-2xl font-semibold tracking-tight group-hover:underline group-focus-visible:underline"
          >
            {{ post.title }}
          </h2>
          <p v-if="post.excerpt" class="text-muted-foreground mt-3">{{ post.excerpt }}</p>
          <div v-if="post.tags?.length" class="mt-4 flex flex-wrap gap-2">
            <span
              v-for="tag in post.tags"
              :key="tag"
              class="border-border text-muted-foreground rounded-full border px-2.5 py-0.5 text-xs"
            >
              {{ tag }}
            </span>
          </div>
        </RouterLink>
      </li>
    </ul>
    <p v-else class="text-muted-foreground mt-8">{{ t('blog.empty') }}</p>
  </section>
</template>
