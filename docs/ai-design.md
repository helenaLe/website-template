# AI design workflow

This template is built to work with three categories of AI tooling. Each has a place; using all three together is normal.

## 1. Impeccable — design skill for Claude Code

[Impeccable](https://impeccable.style) gives Claude Code real design vocabulary, anti-pattern detection, and a live mode that writes variants directly into source via HMR. Apache 2.0, free.

### One-time setup (per developer)

```bash
npx skills add pbakaus/impeccable
```

The installer auto-detects your AI harness (Claude Code, Cursor, Codex CLI, Gemini CLI, etc.). After install you have ~23 commands, including:

- `/impeccable audit` — scan the current page for anti-patterns (gradient text, nested cards, glassmorphism, etc.)
- `/impeccable polish` — refine an existing component using `DESIGN.md` tokens
- `/typeset`, `/colorize`, `/animate` — discipline-specific micro-commands
- `/audit` — shorthand alias if you pin Impeccable

Pinning shortens commands; see Impeccable's docs.

### Live mode

With `pnpm dev` running:

1. Install the [Impeccable Chrome extension](https://impeccable.style)
2. Pick an element in the browser
3. Drop a comment or sketch the change
4. Get 3 variants generated; accept one → it writes directly into source via Vite HMR

Live mode supports Vite, so this template works out of the box. It also supports Next, SvelteKit, Astro, Nuxt — handy if you fork to a sister project.

### Context files (read every session)

Impeccable loads [`DESIGN.md`](../DESIGN.md) and [`PRODUCT.md`](../PRODUCT.md) at the start of every conversation. Keep them current:

- Update `DESIGN.md` whenever you change a token value, add a component pattern, or decide on a motion principle.
- Update `PRODUCT.md` when audience, voice, or anti-references shift.

Stale context = stale output. Treat both files as production code.

## 2. Component generators — v0, Magic Patterns, Stitch

For one-off generation (a pricing card, a hero variant, an FAQ accordion) the dedicated generators are fastest.

| Tool | Best for | Output |
|---|---|---|
| [v0.dev](https://v0.dev) | Single components from text prompts | Vue / React / HTML + Tailwind |
| [Magic Patterns](https://magicpatterns.com) | Multi-screen flows with infinite-canvas review | Vue / React / HTML + Tailwind |
| [Google Stitch](https://stitch.withgoogle.com) | Brand-consistent screens via Gemini, multi-framework export | HTML / Tailwind / Vue / Flutter / SwiftUI |
| [Windframe](https://windframe.dev) | Drag-and-drop with template library | Vue (incl. Nuxt) / React / Svelte |

Standard workflow:

```
1. Generate variant in tool of choice, with PRODUCT.md voice in the prompt
2. Copy Vue + Tailwind output
3. Paste into src/components/sections/{NewSection}.vue
4. Wire translations (move strings to src/locales/{de,en}.json)
5. Run /impeccable audit on the new file
6. Iterate or ship
```

Don't paste raw English copy from generators into production. Always extract to i18n first.

## 3. Open Design — local prototyping (greenfield only)

[Open Design](https://github.com/nexu-io/open-design) is for the *prototyping phase before code*. Local-first (desktop / Docker / source), delegates to your existing CLI agent, ships 31 built-in skills and 72 design systems (Linear, Stripe, Vercel, Apple, Notion).

**When to use:** at the very start of a new project, when the brand identity isn't decided yet. Use it to explore directions, lock decisions via discovery forms, export a `DESIGN.md`-shaped design system.

**Not a runtime dependency.** Never imported by this template. Output (a `DESIGN.md` and visual references) feeds *into* the project, then Open Design is no longer in the loop.

## End-to-end workflow

```
greenfield project:               ongoing project:

  Open Design                       Impeccable (live mode + audit)
  prototyping                       v0 / Stitch (component gen)
       │                                   │
       ▼                                   ▼
  DESIGN.md       ◀──────  edited by  ──▶  Claude Code edits
  PRODUCT.md                                source files
                                                 │
                                                 ▼
                                          /impeccable audit
                                                 │
                                                 ▼
                                              ship
```

## When NOT to use AI design tools

- **Typography hierarchy on existing pages** — the spec is in `DESIGN.md`, no AI needed. Just match.
- **Copy editing** — use a writer or Claude directly with `PRODUCT.md` as voice reference. Generators are bad at brand voice.
- **Accessibility audits** — use Lighthouse and `vue-axe` (dev-only). AI design tools are not WCAG-aware.
- **DSGVO/legal text** — never. The markdown templates in `src/content/pages/imprint*.md` and `privacy*.md` need a human (ideally a lawyer).
- **Content writing for events / about** — the AI doesn't know your events. Write yourself.

## Updating context files

Treat `DESIGN.md` and `PRODUCT.md` as production code:

```bash
# after any major design or voice decision
$EDITOR DESIGN.md PRODUCT.md
git add DESIGN.md PRODUCT.md
git commit -m "design: <what changed> for <why>"
```

Bad commits: "tweak design" / "update product." Good commits: "raise body text contrast (a11y feedback from client)" / "add anti-reference: bento grids (overused in agency portfolios)".

## Sanity checks before shipping

Before any deploy:

1. `/impeccable audit` on changed files
2. `pnpm build` — type-check + SSG must pass
3. Lighthouse local run on `pnpm preview` — 90+ on all four metrics
4. Manual click-through `/de` and `/en` — all pages, all links work
5. Form submission test (dev or `pnpm wrangler pages dev` for real Functions)
