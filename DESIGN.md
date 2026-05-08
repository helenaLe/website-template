# Design System

This file is loaded by AI design tools (Impeccable, Claude Code) every session. Keep it current — every meaningful design decision in this codebase should be documented here. The actual values live in [`src/style.css`](src/style.css) — this doc explains *intent*.

## Color tokens

All colors are HSL CSS variables in `src/style.css`. Light and dark modes are defined; the `dark` class on `<html>` toggles dark mode (manual toggle is not yet wired — Phase 8).

| Token | Light HSL | Dark HSL | Intent |
|---|---|---|---|
| `--background` | `0 0% 100%` | `222.2 84% 4.9%` | Page background |
| `--foreground` | `222.2 84% 4.9%` | `210 40% 98%` | Primary text & icons |
| `--muted` | `210 40% 96.1%` | `217.2 32.6% 17.5%` | Subtle surfaces (cards, hover states, callouts) |
| `--muted-foreground` | `215.4 16.3% 46.9%` | `215 20.2% 65.1%` | Secondary text, metadata |
| `--border` | `214.3 31.8% 91.4%` | `217.2 32.6% 17.5%` | Component borders |
| `--input` | same as `--border` | same as `--border` | Form input borders |
| `--primary` | `222.2 47.4% 11.2%` | `210 40% 98%` | Primary CTA backgrounds |
| `--primary-foreground` | `210 40% 98%` | `222.2 47.4% 11.2%` | Text on primary |
| `--accent` | same as `--muted` | same as `--muted` | Accent surfaces |
| `--ring` | `222.2 84% 4.9%` | `212.7 26.8% 83.9%` | Focus rings |

**Always use Tailwind utilities** (`bg-background`, `text-foreground`, `border-border`). Never hard-code HSL values inline. To add a new semantic color, add the variable in both `:root` and `.dark`, then expose it in `@theme inline`.

The shadcn-vue palette is followed exactly so future `npx shadcn-vue add ...` components drop in without re-theming.

## Typography

- **Family:** Inter Variable (self-hosted via `@fontsource-variable/inter`). Set as `--font-sans`.
- **Variable axes:** weight (100–900). Use `font-medium` (500), `font-semibold` (600), `font-bold` (700).
- **Display heading (h1):** `text-4xl sm:text-5xl` or `sm:text-6xl`, `font-bold`, `tracking-tight`
- **Section heading (h2):** `text-2xl` or `text-xl`, `font-semibold`, `tracking-tight`
- **Body:** `text-base` (16px) default, `text-lg sm:text-xl` for hero subtitles, `text-sm` for nav/metadata, `text-xs` for tiny labels
- **Eyebrow labels:** `text-xs font-medium uppercase tracking-widest text-muted-foreground` — used above heroes to set context

Markdown-rendered content (About, Imprint, Privacy, event detail bodies) uses `@tailwindcss/typography`'s `prose prose-neutral dark:prose-invert` classes for sane defaults.

## Spacing

Tailwind's 4px base scale. Reference patterns used across pages:

- **Section vertical:** `py-16 sm:py-24` (lighter sections), `py-24 sm:py-32` (hero, marketing)
- **Section horizontal:** `px-4 sm:px-6` always
- **Container widths:** `max-w-2xl` (forms, narrow text), `max-w-3xl` (prose), `max-w-4xl` (event lists, feature grids), `max-w-6xl` (header/footer)
- **Stack rhythm:** `space-y-4` for tight lists, `space-y-5` for forms, `space-y-6` for related-card stacks
- **Inline rhythm:** `gap-3` for button rows, `gap-6` for nav, `gap-8` for unrelated UI clusters

## Radius

`--radius: 0.5rem` (8px) — exposed as `rounded-md`. `rounded-sm` (calc(--radius - 4px)) for badges; `rounded-lg` (= --radius) for cards. Buttons use `rounded-md`.

## Motion

- **Hover transitions:** `transition-colors` (200ms default) on links and nav, `transition-opacity` on filled buttons
- **Page transitions:** none currently — rely on browser-native navigation. View Transitions API can be added later (Vue 3 has built-in support)
- **Banners (CookieNotice):** 200ms opacity fade in/out
- **No animated decorations.** Don't add bouncing arrows, parallax, or scroll-jacking.

## Responsive breakpoints

Mobile-first. Tailwind defaults are used unchanged:

- `sm: 640px` — tablets and larger phones (most layouts open up here)
- `md: 768px` — desktop nav becomes visible
- `lg: 1024px` — wider canvases
- `xl: 1280px` — content max-width caps already by `max-w-6xl`

Below `sm`, default to single column with full-bleed sections.

## Component patterns

- **Buttons:** filled primary uses `bg-foreground text-background`; secondary uses `border-border` outline. Both `rounded-md`, `px-5 py-2.5` (medium) or `px-5 py-3` (large CTA).
- **Cards (event list items):** `border border-border rounded-lg p-6`, hover `bg-muted`. No shadows by default.
- **Form inputs:** `border-input bg-background rounded-md px-3 py-2 text-sm`, focus `ring-2 ring-ring`. Labels are `text-sm font-medium` above the input.
- **Navigation links:** `text-muted-foreground hover:text-foreground transition-colors`. Active state via `active-class="text-foreground"`.

## Anti-patterns

This template **intentionally avoids**:

- Purple or pink gradients (anywhere)
- Gradient text on headings
- Nested cards (card-inside-card)
- Glassmorphism without functional reason
- Decorative emoji as design language (✨ 🚀 💡 in headings)
- Bento grids for marketing pages
- Multiple competing CTAs above the fold
- Loading spinners that show for >300ms (use skeletons or progressive content instead)
- Auto-playing video/animations
- Cookie consent walls that block content (we use a non-blocking notice)

When generating new components with v0/Stitch/Impeccable, the AI should reject these patterns by default. If a generated variant uses one, regenerate.
