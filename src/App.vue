<script setup lang="ts">
import AppHeader from '@/components/layout/AppHeader.vue'
import AppFooter from '@/components/layout/AppFooter.vue'
import CookieNotice from '@/components/CookieNotice.vue'
import { useAlternates } from '@/composables/useAlternates'
import { useAnalytics } from '@/composables/useAnalytics'

useAlternates()
useAnalytics()
</script>

<template>
  <div class="flex min-h-screen flex-col">
    <a
      href="#main"
      class="focus:bg-foreground focus:text-background sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:px-3 focus:py-2"
    >
      Skip to content
    </a>
    <AppHeader />
    <main id="main" class="flex-1">
      <RouterView />
    </main>
    <AppFooter />
    <CookieNotice />
  </div>
</template>
