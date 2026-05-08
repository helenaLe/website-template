---
title: Hinter den Kulissen — unser Design-Prozess
date: 2026-04-15
locale: de
excerpt: Wie wir Design-Entscheidungen für Kunden-Websites treffen — von der ersten Skizze bis zum Token-Sync zwischen Figma und Code.
author: Team
tags:
  - design
  - workflow
gallery:
  - src: /sample/img-1.svg
    alt: Wireframe-Skizze
    caption: Phase 1 — Wireframes (bewusst grob)
  - src: /sample/img-2.svg
    alt: Design-System-Übersicht
    caption: Phase 2 — Tokens und Komponenten
  - src: /sample/img-3.svg
    alt: Prototyp im Browser
    caption: Phase 3 — Prototyp im Browser
  - src: /sample/img-4.svg
    alt: Code-Handoff
    caption: Phase 4 — Code-Handoff
---

Jedes neue Kunden-Projekt startet mit vier Phasen: Wireframes, Tokens, Prototyp, Handoff. Jede Phase produziert ein konkretes Artefakt — keine Slide-Decks, keine Pixelpolitur an der falschen Stelle.

## 1. Wireframes

Bevor wir Farben oder Typografie diskutieren, klären wir die Inhaltshierarchie. Was ist das wichtigste Element auf der Seite? Was kommt darunter?

Wir nutzen dafür bewusst grobe Wireframes — Boxes und Linien, keine Pixelgenauigkeit. Das verschiebt die Diskussion von "ist das Schriftbild richtig" auf "ist die Reihenfolge der Inhalte richtig".

## 2. Tokens

Sobald die Hierarchie steht, definieren wir das Design-System: Farben, Typografie, Spacing, Radien. Alles als CSS-Variablen, alles versioniert.

Hier kommt Tailwind v4's `@theme inline` zum Einsatz — die Variablen werden automatisch zu Tailwind-Utilities, die Komponenten konsumieren.

## 3. Prototyp

Statt in Figma zu polieren, bauen wir einen Click-Prototyp direkt im Browser. Vue 3 + Tailwind. Real responsive, real interaktiv. Das deckt UX-Lücken auf, die in Figma unsichtbar bleiben.

## 4. Handoff

Beim Handoff bekommt der Kunde keine PSD-Files, sondern ein Repo. Tailwind-Klassen sind die Quelle der Wahrheit. Figma-Frames dienen als Referenz, nicht als Spec.

---

Fragen oder Feedback? [Schreib uns](/de/contact).
