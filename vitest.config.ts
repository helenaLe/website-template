import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vitest/config'

// Separate vitest config — keeps the SSG/build plugins (content-collections,
// markdown, i18n) out of the test runner so it exits cleanly.
export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    globals: false,
    include: ['src/**/*.{test,spec}.ts'],
  },
})
