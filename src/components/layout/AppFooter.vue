<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useLocalePath } from '@/lib/utils'

const { t } = useI18n()
const localePath = useLocalePath()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-border bg-background border-t">
    <div
      class="text-muted-foreground mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm sm:flex-row sm:items-center sm:justify-between sm:px-6"
    >
      <p>{{ t('footer.copyright', { year }) }}</p>
      <nav class="flex gap-6" :aria-label="t('footer.imprint')">
        <RouterLink :to="localePath('/imprint')" class="hover:text-foreground transition-colors">
          {{ t('footer.imprint') }}
        </RouterLink>
        <RouterLink :to="localePath('/privacy')" class="hover:text-foreground transition-colors">
          {{ t('footer.privacy') }}
        </RouterLink>
      </nav>
    </div>
  </footer>
</template>
