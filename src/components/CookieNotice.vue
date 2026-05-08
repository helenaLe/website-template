<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useCookieConsent } from '@/composables/useCookieConsent'
import { useLocalePath } from '@/lib/utils'

const { t } = useI18n()
const localePath = useLocalePath()
const { needsDecision, accept, decline } = useCookieConsent()
</script>

<template>
  <Transition name="cookie-fade">
    <div
      v-if="needsDecision"
      role="dialog"
      aria-live="polite"
      :aria-label="t('cookie.title')"
      class="border-border bg-background fixed inset-x-4 bottom-4 z-50 mx-auto max-w-2xl rounded-lg border p-5 shadow-lg sm:inset-x-auto sm:left-1/2 sm:-translate-x-1/2"
    >
      <h2 class="text-sm font-semibold">{{ t('cookie.title') }}</h2>
      <p class="text-muted-foreground mt-2 text-sm">
        {{ t('cookie.body') }}
        <RouterLink
          :to="localePath('/privacy')"
          class="hover:text-foreground underline underline-offset-2"
        >
          {{ t('cookie.learnMore') }}
        </RouterLink>
      </p>
      <div class="mt-4 flex gap-3">
        <button
          type="button"
          class="bg-foreground text-background rounded-md px-4 py-2 text-sm font-medium transition-opacity hover:opacity-90"
          @click="accept"
        >
          {{ t('cookie.accept') }}
        </button>
        <button
          type="button"
          class="border-border hover:bg-muted rounded-md border px-4 py-2 text-sm font-medium transition-colors"
          @click="decline"
        >
          {{ t('cookie.decline') }}
        </button>
      </div>
    </div>
  </Transition>
</template>

<style scoped>
.cookie-fade-enter-active,
.cookie-fade-leave-active {
  transition: opacity 0.2s ease;
}
.cookie-fade-enter-from,
.cookie-fade-leave-to {
  opacity: 0;
}
</style>
