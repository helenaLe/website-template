---
title: Vue 3.6 Vapor Mode — what changes?
date: 2026-04-02
locale: en
excerpt: Vapor Mode compiles Vue templates directly into DOM operations — no Virtual DOM. What does that mean in practice?
author: Team
tags:
  - vue
  - performance
---

Vue 3.6 ships Vapor Mode as an opt-in feature. The idea: no Virtual DOM, no reconciler — the compiler emits direct DOM code for reactive updates.

## Why?

Virtual DOM is a generic solution. For most apps it's plenty. But on very large component trees or high-frequency updates (charts, editors, animations), the reconciler overhead becomes noticeable.

Vapor Mode skips it. Templates compile to specialized update functions that touch only the DOM nodes that actually change.

## What does it buy you?

- **Bundle size** drops because no runtime reconciler ships (for Vapor components).
- **Runtime performance** measurably improves on update-heavy components.
- **DX stays the same** — you still write SFC with `<script setup>`.

Caveats: composables and plugins must be Vapor-compatible. Most popular libraries are being migrated.

## When is it worth it?

For a marketing site like this one: not really. Reconciler overhead on a handful of static components is in the noise.

For a dashboard with live updates across 200+ components simultaneously: definitely worth trying.
