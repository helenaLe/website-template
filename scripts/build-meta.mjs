#!/usr/bin/env node
import fs from 'node:fs'
import path from 'node:path'

const SITE_URL = (process.env.VITE_SITE_URL || 'https://example.com').replace(/\/$/, '')
const SUPPORTED_LOCALES = ['de', 'en']
const DEFAULT_LOCALE = 'de'
const STATIC_PAGES = ['', 'about', 'services', 'blog', 'contact', 'events']
const NOINDEX_PAGES = ['imprint', 'privacy']

function listMarkdownSlugs(rootDir, locale) {
  const dir = path.resolve(`./${rootDir}/${locale}`)
  if (!fs.existsSync(dir)) return []
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
}

function pathFor(locale, key) {
  if (key.kind === 'static') {
    return key.page ? `/${locale}/${key.page}` : `/${locale}`
  }
  return `/${locale}/${key.collection}/${key.slug}`
}

const pageKeys = new Set()
for (const locale of SUPPORTED_LOCALES) {
  for (const page of STATIC_PAGES) {
    pageKeys.add(JSON.stringify({ kind: 'static', page }))
  }
  for (const slug of listMarkdownSlugs('src/content/events', locale)) {
    pageKeys.add(JSON.stringify({ kind: 'item', collection: 'events', slug }))
  }
  for (const slug of listMarkdownSlugs('src/content/posts', locale)) {
    pageKeys.add(JSON.stringify({ kind: 'item', collection: 'blog', slug }))
  }
}
const allKeys = Array.from(pageKeys).map((k) => JSON.parse(k))

const entries = []
for (const key of allKeys) {
  for (const locale of SUPPORTED_LOCALES) {
    entries.push({
      loc: `${SITE_URL}${pathFor(locale, key)}`,
      alternates: [
        ...SUPPORTED_LOCALES.map((l) => ({
          hreflang: l,
          href: `${SITE_URL}${pathFor(l, key)}`,
        })),
        { hreflang: 'x-default', href: `${SITE_URL}${pathFor(DEFAULT_LOCALE, key)}` },
      ],
    })
  }
}

const xmlEscape = (s) =>
  String(s).replace(
    /[&<>'"]/g,
    (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&apos;', '"': '&quot;' })[c],
  )

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries
  .map(
    (e) => `  <url>
    <loc>${xmlEscape(e.loc)}</loc>
${e.alternates
  .map(
    (a) =>
      `    <xhtml:link rel="alternate" hreflang="${a.hreflang}" href="${xmlEscape(a.href)}" />`,
  )
  .join('\n')}
  </url>`,
  )
  .join('\n')}
</urlset>
`

const distDir = path.resolve('./dist')
fs.mkdirSync(distDir, { recursive: true })
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap)

const robots = `User-agent: *
Allow: /
Disallow: /api/
${NOINDEX_PAGES.map((p) => SUPPORTED_LOCALES.map((l) => `Disallow: /${l}/${p}`).join('\n')).join('\n')}

Sitemap: ${SITE_URL}/sitemap.xml
`
fs.writeFileSync(path.join(distDir, 'robots.txt'), robots)

console.log(
  `[meta] wrote ${entries.length} URLs to dist/sitemap.xml and dist/robots.txt (SITE_URL=${SITE_URL})`,
)
