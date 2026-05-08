<script setup lang="ts">
import { RouterLink } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useLocalePath } from '@/lib/utils'
import Logo from './Logo.vue'
import LocaleSwitcher from './LocaleSwitcher.vue'

const { t } = useI18n()
const localePath = useLocalePath()

const navItems = [
  { to: '/', label: 'nav.home' },
  { to: '/about', label: 'nav.about' },
  { to: '/services', label: 'nav.services' },
  { to: '/blog', label: 'nav.blog' },
  { to: '/events', label: 'nav.events' },
  { to: '/contact', label: 'nav.contact' },
] as const
</script>

<template>
  <header class="border-border bg-background/80 sticky top-0 z-40 w-full border-b backdrop-blur">
    <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
      <RouterLink
        :to="localePath('/')"
        class="flex items-center gap-2 font-semibold tracking-tight"
        :aria-label="t('site.name')"
      >
        <Logo class="size-7" />
        <span>{{ t('site.name') }}</span>
      </RouterLink>
      <nav
        class="hidden items-center gap-6 text-sm md:flex"
        :aria-label="t('nav.home')"
      >
        <RouterLink
          v-for="item in navItems"
          :key="item.to"
          :to="localePath(item.to)"
          class="text-muted-foreground hover:text-foreground transition-colors"
          active-class="text-foreground"
        >
          {{ t(item.label) }}
        </RouterLink>
      </nav>
      <LocaleSwitcher />
    </div>
  </header>
</template>
