---
title: Vue 3.6 Vapor Mode — was ändert sich?
date: 2026-04-02
locale: de
excerpt: Vapor Mode kompiliert Vue-Templates direkt in DOM-Operationen — kein Virtual DOM. Was bedeutet das praktisch?
author: Team
tags:
  - vue
  - performance
---

Vue 3.6 bringt Vapor Mode als opt-in Feature. Die Idee: kein Virtual DOM, kein Reconciler — der Compiler erzeugt direkten DOM-Code für reaktive Updates.

## Warum?

Virtual DOM ist eine generische Lösung. Für die meisten Apps reicht sie locker. Aber bei sehr großen Komponenten-Bäumen oder hochfrequenten Updates (Charts, Editoren, Animationen) ist der Reconciler-Overhead spürbar.

Vapor Mode überspringt das. Templates werden zu spezialisierten Update-Funktionen kompiliert, die nur die Stellen am DOM anfassen, die sich tatsächlich ändern.

## Was bringt es?

- **Bundle-Größe** sinkt, weil kein Runtime-Reconciler mehr drin ist (für Vapor-Komponenten).
- **Laufzeit-Performance** steigt bei Update-lastigen Komponenten messbar.
- **DX bleibt gleich** — du schreibst weiterhin SFC mit `<script setup>`.

Einschränkungen: Composables und Plugins müssen Vapor-kompatibel sein. Die meisten gängigen Libraries werden migriert.

## Wann lohnt es sich?

Für eine Marketing-Website wie diese hier: nicht. Der Reconciler-Overhead bei einer Handvoll statischer Komponenten ist im Rauschen.

Für ein Dashboard mit Live-Updates auf 200+ Komponenten gleichzeitig: definitiv ausprobieren.
