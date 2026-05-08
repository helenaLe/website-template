---
title: Behind the scenes — our design process
date: 2026-04-15
locale: en
excerpt: How we make design decisions for client websites — from first sketch to token sync between Figma and code.
author: Team
tags:
  - design
  - workflow
gallery:
  - src: /sample/img-1.svg
    alt: Wireframe sketch
    caption: Phase 1 — Wireframes (deliberately rough)
  - src: /sample/img-2.svg
    alt: Design system overview
    caption: Phase 2 — Tokens and components
  - src: /sample/img-3.svg
    alt: Browser prototype
    caption: Phase 3 — Prototype in the browser
  - src: /sample/img-4.svg
    alt: Code handoff
    caption: Phase 4 — Code handoff
---

Every new client project starts with four phases: wireframes, tokens, prototype, handoff. Each phase produces a concrete artifact — no slide decks, no pixel-pushing in the wrong place.

## 1. Wireframes

Before we discuss colors or typography, we resolve content hierarchy. What's the most important element on the page? What comes below it?

We deliberately use rough wireframes — boxes and lines, no pixel precision. That shifts the discussion from "is the type right" to "is the content order right."

## 2. Tokens

Once hierarchy is settled, we define the design system: colors, typography, spacing, radii. All as CSS variables, all versioned.

This is where Tailwind v4's `@theme inline` shines — the variables become Tailwind utilities automatically, and components consume them.

## 3. Prototype

Instead of polishing in Figma, we build a click-prototype directly in the browser. Vue 3 + Tailwind. Real responsive, real interactive. That surfaces UX gaps invisible in Figma.

## 4. Handoff

Clients don't receive PSD files — they receive a repo. Tailwind classes are the source of truth. Figma frames are reference, not spec.

---

Questions or feedback? [Drop us a line](/en/contact).
