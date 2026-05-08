---
title: Willkommen im Blog
date: 2026-03-01
locale: de
excerpt: Was ihr hier erwarten könnt — Notizen zu Vue, Tailwind, KI-Tooling und alltäglichen Web-Themen.
author: Team
tags:
  - intro
---

Dieses Blog ist Teil des Website-Templates, mit dem ihr gerade rumklickt. Es zeigt zwei Dinge: wie typisierte Markdown-Sammlungen funktionieren, und wie wir bei kleineren Themen Notizen veröffentlichen.

## Was hier landet

- **Tech-Notizen** zu Vue 3, Tailwind v4, content-collections und ähnlichem Werkzeug.
- **Workflow-Posts** über unseren Arbeitsalltag — Code Reviews, KI-Tooling, Design-Prozesse.
- **Releases**, wenn wir am Template etwas Größeres ändern.

Frequenz: locker, ein paar Posts pro Monat. Kein RSS-Druck.

## Wie es funktioniert

Jeder Post liegt als Markdown-Datei unter `src/content/posts/{de,en}/`. Das Frontmatter (Titel, Datum, Tags, optional Galerie) wird via Zod validiert und ist getypt — Tippfehler im Titel-Feld sind Build-Fehler, keine Laufzeit-Überraschungen.

Neue Posts → Markdown-Datei droppen, push, deploy. Kein CMS, kein Backend.
