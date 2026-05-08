# Product Context

This file is loaded by AI design tools every session. It captures *who* the site is for, *how* it should sound, and *what it must not become*.

## Audience

This is a Vue website template targeted at:

- **German-market agencies** building marketing/event/portfolio sites for clients. DSGVO/TMG compliance (Impressum, Datenschutz, no Google Fonts CDN, privacy-friendly analytics) is a hard requirement, not an afterthought.
- **Indie developers** who want a modern Vue starter without adopting Nuxt's magic. They prefer explicit routing, explicit i18n, explicit content pipeline.
- **Event organizers and community sites** that need a real content layer (markdown collections, typed frontmatter) without running a headless CMS.

Users are technical: they read [README.md](README.md), edit `.md` files, run `pnpm dev`, deploy to Cloudflare Pages. They're not the target audience for a no-code builder.

## Brand voice

- **Clear and direct.** No buzzword bullshit. No hype. State what is.
- **Honest about scope.** "We use Plausible — no cookies, no IP storage" beats "privacy-first analytics solution."
- **German-market sensibilities.** Legal/compliance pages are first-class. Translations (DE/EN) are equally cared for, not afterthoughts.
- **Confident but not loud.** A single concise CTA per section. No three-exclamation-point energy.
- **Respect the reader.** Assume they can read a paragraph; don't bullet-point everything.

The About page voice ("No buzzword bullshit, no endless loading spinners") is the canonical voice example. Match it.

## Anti-references

We do **not** want this template to look or feel like:

- **Generic SaaS landing pages** — gradient hero, three-column "features" grid with icons, "Trusted by" logo bar, vague testimonials.
- **Designer-agency portfolios** — kinetic typography, full-screen video loops, scroll-jacking, cursor that becomes a glowing orb.
- **AI-generated "vibe coded" pages** — bento grids, emoji-led headings, purple gradients, "Built with AI in 30 seconds" energy.
- **Bootstrap-era admin templates** — chunky cards, overuse of accents, drop shadows everywhere.
- **Webflow/Framer templates** — all look the same, all feel hollow when you read the copy.

When generating new components or sections, the AI should resist defaulting to these patterns even if they're statistically common in training data.

## Key user journeys

1. **Fork → brand → ship.** Developer clones, replaces brand placeholders in `DESIGN.md` (color tokens), `PRODUCT.md` (voice), legal markdown templates, sets `VITE_SITE_URL` + `RESEND_API_KEY` + optional `VITE_PLAUSIBLE_DOMAIN`, deploys to Cloudflare Pages. **Target: <2 hours from clone to live.**
2. **Add an event.** Drop `src/content/events/de/{slug}.md` (and optionally an `en/` mirror), push, redeploy. **Zero code changes.** SSG picks up the route automatically.
3. **Update copy.** Edit `src/locales/{de,en}.json` for UI strings, or `.md` files in `src/content/pages/` for legal/about copy. **Zero code changes.**
4. **Add a homepage section.** Edit `src/pages/Home.vue`. Generate a new section with v0 or `/impeccable polish`, paste into `src/components/sections/`, wire translations.
5. **Customize the design system.** Edit color HSL values in `src/style.css`, update `DESIGN.md` to reflect, AI tools auto-pick-up the new tokens.

## Success metrics

- **Lighthouse:** 100/100/100/100 on the home page (Performance / Accessibility / Best Practices / SEO)
- **TTI:** under 1s on simulated 4G
- **JS shipped:** < 80KB gzip total
- **Build time:** under 30s clean (currently ~10s)
- **Time to first commit:** new contributor reads README, runs `pnpm install && pnpm dev`, and has the site running in under 5 minutes
- **Time to add a new event:** under 1 minute
