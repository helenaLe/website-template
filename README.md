# Website Template

A modern Vue 3 + Vite starter for fast, multilingual marketing/event websites — with AI-assisted design tooling, DSGVO/TMG compliance baked in, and a static-site build that pre-renders every locale.

## Quickstart

```bash
git clone <this-repo> my-site
cd my-site
pnpm install
pnpm dev
```

Opens at <http://localhost:5173>. Root redirects to `/de`. Switch language via the header buttons.

## Stack

- **Vue 3** + **Vue Router** + **TypeScript** (strict)
- **Vite 6** + **vite-ssg** — static site generation, 19 prerendered pages
- **Tailwind CSS v4** + **shadcn-vue**-compatible HSL token system
- **vue-i18n** with locale-prefixed routes (`/de`, `/en`)
- **@unhead/vue** for per-page meta, OG, JSON-LD
- **content-collections** (typed events) + **unplugin-vue-markdown** (one-off pages)
- **vee-validate + zod** for forms
- **@fontsource-variable/inter** — self-hosted, no Google Fonts CDN
- **Plausible Analytics** (privacy-friendly, opt-in via env var)
- **vitest + jsdom** for unit tests
- **ESLint + Prettier**, **GitHub Actions** CI, **Lighthouse CI** assertions

## Project structure

```
src/
├── pages/                  # Route components (.vue)
├── content/
│   ├── pages/              # About, Services, Imprint, Privacy as .{de,en}.md
│   ├── events/{de,en}/     # Typed event collection
│   └── posts/{de,en}/      # Typed blog post collection (with optional gallery field)
├── components/
│   ├── layout/             # Header, Footer, Logo, LocaleSwitcher
│   ├── Gallery.vue         # Image grid + lightbox (keyboard nav, body scroll lock)
│   └── CookieNotice.vue
├── composables/            # useSeo, useAlternates, useAnalytics, useCookieConsent
├── locales/de.json,en.json # i18n strings
├── lib/                    # cn(), formatDate(), site config
└── style.css               # Tailwind v4 + design tokens

functions/api/contact.ts    # Cloudflare Pages function (Resend e-mail)
public/_redirects, _headers # CF Pages routing + security headers
content-collections.ts      # Typed event schema (Zod)
scripts/build-meta.mjs      # Sitemap + robots.txt generator
DESIGN.md, PRODUCT.md       # AI design context (loaded by Impeccable)
docs/ai-design.md           # AI tooling workflow guide
```

## Customization checklist

After cloning, work through these in order — should take well under 2 hours:

1. **Brand identity** — edit color HSL values in [src/style.css](src/style.css), update [DESIGN.md](DESIGN.md)
2. **Voice & audience** — edit [PRODUCT.md](PRODUCT.md)
3. **UI copy** — edit [src/locales/de.json](src/locales/de.json) and [en.json](src/locales/en.json)
4. **About page** — edit [src/content/pages/about.de.md](src/content/pages/about.de.md) and `about.en.md`
5. **Legal** — replace `[BRACKET]` placeholders in `src/content/pages/imprint.{de,en}.md` and `privacy.{de,en}.md`. **Get a lawyer to review.**
6. **Events & blog posts** — drop `.md` files in `src/content/events/{de,en}/` or `src/content/posts/{de,en}/`. See existing samples for the frontmatter shape. Blog posts support an optional `gallery` array (rendered via [Gallery.vue](src/components/Gallery.vue)) and `tags`.
7. **Logo & favicon** — replace the placeholder mark in [src/components/layout/Logo.vue](src/components/layout/Logo.vue) (uses `currentColor`, swap the `<rect>`/`<path>` for your SVG). Replace [public/favicon.svg](public/favicon.svg) with your favicon (the placeholder uses `prefers-color-scheme` for dark-mode adaptation).
8. **OG image** — drop a 1200×630 PNG at `public/og-default.png`
9. **Env vars** — `cp .env.example .env`, set `VITE_SITE_URL`
10. **Site name** — search-replace `Website Template` in `src/locales/`, `package.json`, `wrangler.toml`.

## Configuration

| Env var | When | Purpose |
|---|---|---|
| `VITE_SITE_URL` | always (prod) | Base URL for canonicals, OG, hreflang, sitemap. |
| `VITE_PLAUSIBLE_DOMAIN` | optional | Enables Plausible Analytics. Domain must match Plausible dashboard. |
| `VITE_PLAUSIBLE_HOST` | optional | Override `https://plausible.io` for self-hosted Plausible. |
| `RESEND_API_KEY` | prod | Server-side: enables contact form e-mail. Set in CF Pages → Settings → Environment variables. |
| `CONTACT_TO_EMAIL` | prod | Where contact-form messages are delivered. |
| `CONTACT_FROM_EMAIL` | prod | Verified Resend sender (defaults to `noreply@example.com`). |

## Scripts

| Script | Purpose |
|---|---|
| `pnpm dev` | Vite dev server (HMR, contact form stub middleware) |
| `pnpm build` | Content build → typecheck → SSG → sitemap/robots |
| `pnpm preview` | Serve `dist/` (port 4173) |
| `pnpm test` | Run Vitest once |
| `pnpm test:watch` | Vitest in watch mode |
| `pnpm typecheck` | `vue-tsc --noEmit` (after content build) |
| `pnpm lint` / `pnpm lint:fix` | ESLint |
| `pnpm format` / `pnpm format:check` | Prettier |
| `pnpm build:content` | Generate content-collections types only |

## Deploy

### Cloudflare Pages (recommended)

1. Connect your repo at <https://dash.cloudflare.com> → Pages
2. Build command: `pnpm build`
3. Build output: `dist`
4. Environment variables (Settings → Environment variables):
   - `VITE_SITE_URL=https://yourdomain.tld`
   - `RESEND_API_KEY=…` (if using contact form)
   - `CONTACT_TO_EMAIL=…`
5. Push to `main` → CF Pages auto-builds. `_redirects` (root → `/de`) and `_headers` (CSP, cache) are picked up automatically. Functions in [`functions/api/`](functions/api/) deploy as edge functions.

For manual CLI deploys:

```bash
pnpm dlx wrangler pages deploy dist --project-name=website-template
```

### Netlify / Vercel

Same build command and output dir. The `_redirects` format is Netlify-compatible. For Vercel, convert to `vercel.json` redirects. The contact-form Function needs platform-specific adaptation (Netlify Functions, Vercel Edge Functions).

## SEO & meta

`pnpm build` produces:

- 19 prerendered HTML files (index + 6 pages × 2 locales + 6 event detail pages)
- `dist/sitemap.xml` — locale-aware with `xhtml:link` hreflang alternates
- `dist/robots.txt` — disallow `/api/`, `/de/imprint`, `/en/imprint`, `/de/privacy`, `/en/privacy`
- Per-page `<title>`, description, canonical, OG/Twitter, hreflang alternates via [`useSeo`](src/composables/useSeo.ts)
- `Event` JSON-LD on event detail pages

## Contact form

Form posts to `/api/contact`, served by [`functions/api/contact.ts`](functions/api/contact.ts) on Cloudflare Pages. In dev a Vite middleware stub returns `{ ok: true }` and logs the payload — no real e-mail sent.

To enable real e-mail in production, set `RESEND_API_KEY` + `CONTACT_TO_EMAIL` (and optional `CONTACT_FROM_EMAIL`) in your platform's env vars. Honeypot field + server-side validation are wired.

To swap Resend for another provider (Postmark, SendGrid, Mailgun), edit the fetch call in `functions/api/contact.ts`.

## Analytics & cookies

Plausible Analytics is wired via [`useAnalytics`](src/composables/useAnalytics.ts). Set `VITE_PLAUSIBLE_DOMAIN` to enable. No cookies, no IP storage, no profiling — technically no consent banner is required.

The included [`CookieNotice.vue`](src/components/CookieNotice.vue) is informational, with Accept/Decline buttons that persist via localStorage. If you later add tracking that *does* require consent, gate it behind `useCookieConsent().accepted`.

## AI design tooling

Three layers, used together:

- **[Impeccable](https://impeccable.style)** — Claude Code design skill with anti-pattern detection and live mode. Per-developer install: `npx skills add pbakaus/impeccable`
- **Component generators** — [v0](https://v0.dev), [Magic Patterns](https://magicpatterns.com), [Stitch](https://stitch.withgoogle.com), [Windframe](https://windframe.dev) — all export Vue + Tailwind
- **[Open Design](https://github.com/nexu-io/open-design)** — local-first prototyping for greenfield projects (not a runtime dep)

[`DESIGN.md`](DESIGN.md) and [`PRODUCT.md`](PRODUCT.md) are loaded by AI tools every session — keep them current as production code. Full workflow guide: [docs/ai-design.md](docs/ai-design.md).

## Troubleshooting

**`Cannot find module 'content-collections'`**
Run `pnpm build:content` once to generate the types. `pnpm dev` and `pnpm build` do this automatically.

**`pnpm typecheck` fails after a branch switch**
Stale generated types. Run `pnpm build:content`.

**Contact form 404 in `pnpm preview`**
Vite preview doesn't serve `functions/`. Use `pnpm dlx wrangler pages dev dist` for full local CF Pages parity.

**OG tags / canonicals show `localhost:5173`**
`VITE_SITE_URL` wasn't set at build time. Add to `.env` or inline: `VITE_SITE_URL=https://yourdomain.tld pnpm build`.

**Lighthouse CI flags performance**
Default assertions in [lighthouserc.json](lighthouserc.json) treat performance/SEO/best-practices as `warn` (non-blocking) and accessibility as `error`. Tighten thresholds once you have a baseline.

**ESLint errors on `.agents/skills/…`**
The Impeccable skill installer wrote files into your project. They're already in `.gitignore` and `eslint.config.js` ignores. If you see errors, ensure you're not committing them.

## Project status

- [x] Phase 1 — Skeleton (Vite, Vue, TS, Tailwind v4, shadcn-vue config, ESLint/Prettier)
- [x] Phase 2 — Routing & i18n (DE/EN locale prefix, locale switcher, header/footer)
- [x] Phase 3 — Content pipeline (`unplugin-vue-markdown`, typed `content-collections`)
- [x] Phase 4 — Contact form (vee-validate + zod), Imprint, Privacy templates, Cloudflare Pages function
- [x] Phase 5 — SEO/meta (per-page meta, OG/Twitter, hreflang, JSON-LD events, sitemap, robots)
- [x] Phase 6 — Compliance (cookie notice, Plausible, self-hosted Inter Variable)
- [x] Phase 7 — AI design integration (DESIGN.md, PRODUCT.md, docs/ai-design.md)
- [x] Phase 8 — CI/CD (GitHub Actions, Vitest, Lighthouse CI, CF Pages `_redirects`/`_headers`/`wrangler.toml`)
- [x] Phase 9 — README, customization checklist, deploy guide, troubleshooting
