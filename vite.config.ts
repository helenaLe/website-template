import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import vue from '@vitejs/plugin-vue'
import Markdown from 'unplugin-vue-markdown/vite'
import MarkdownItAnchor from 'markdown-it-anchor'
import contentCollections from '@content-collections/vite'
import tailwindcss from '@tailwindcss/vite'
import VueI18nPlugin from '@intlify/unplugin-vue-i18n/vite'

const SUPPORTED_LOCALES = ['de', 'en'] as const
const STATIC_PAGES = [
  '',
  'about',
  'services',
  'blog',
  'contact',
  'events',
  'imprint',
  'privacy',
] as const

function listMarkdownSlugs(rootDir: string, locale: string): string[] {
  const dir = path.resolve(`./${rootDir}/${locale}`)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
}

function buildIncludedRoutes(): string[] {
  const routes = ['/']
  for (const locale of SUPPORTED_LOCALES) {
    for (const page of STATIC_PAGES) {
      routes.push(page ? `/${locale}/${page}` : `/${locale}`)
    }
    for (const slug of listMarkdownSlugs('src/content/events', locale)) {
      routes.push(`/${locale}/events/${slug}`)
    }
    for (const slug of listMarkdownSlugs('src/content/posts', locale)) {
      routes.push(`/${locale}/blog/${slug}`)
    }
  }
  return routes
}

const devContactStub: Plugin = {
  name: 'dev-contact-stub',
  configureServer(server) {
    server.middlewares.use('/api/contact', (req, res, next) => {
      if (req.method !== 'POST') return next()
      const chunks: Buffer[] = []
      req.on('data', (c: Buffer) => chunks.push(c))
      req.on('end', () => {
        const body = Buffer.concat(chunks).toString()
        console.log('[dev /api/contact stub]', body)
        res.setHeader('Content-Type', 'application/json')
        res.statusCode = 200
        res.end(JSON.stringify({ ok: true, dev: true }))
      })
    })
  },
}

export default defineConfig({
  plugins: [
    vue({ include: [/\.vue$/, /\.md$/] }),
    Markdown({
      markdownItSetup(md) {
        md.use(MarkdownItAnchor, { permalink: false })
      },
    }),
    contentCollections(),
    tailwindcss(),
    VueI18nPlugin({
      include: [path.resolve(fileURLToPath(new URL('./src/locales', import.meta.url)), '**')],
      strictMessage: false,
      runtimeOnly: false,
    }),
    devContactStub,
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  ssgOptions: {
    script: 'async',
    formatting: 'minify',
    crittersOptions: {
      reduceInlineStyles: false,
    },
    includedRoutes() {
      return buildIncludedRoutes()
    },
  },
})
