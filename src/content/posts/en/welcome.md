---
title: Welcome to the blog
date: 2026-03-01
locale: en
excerpt: What you can expect — notes on Vue, Tailwind, AI tooling, and everyday web topics.
author: Team
tags:
  - intro
---

This blog is part of the website template you're clicking around in. It demonstrates two things: how typed Markdown collections work, and how we publish notes on smaller topics.

## What lands here

- **Tech notes** on Vue 3, Tailwind v4, content-collections, and similar tooling.
- **Workflow posts** about our day-to-day — code reviews, AI tooling, design processes.
- **Releases** when we change something significant in the template.

Frequency: relaxed. A few posts per month. No RSS pressure.

## How it works

Each post lives as a Markdown file under `src/content/posts/{de,en}/`. The frontmatter (title, date, tags, optional gallery) is validated via Zod and typed — typos in the title field are build errors, not runtime surprises.

New posts → drop a Markdown file, push, deploy. No CMS, no backend.
