---
title: 'Hallo Welt'
description: 'Der erste Beitrag in diesem Blog.'
pubDate: 2026-12-02
draft: true
---

Willkommen! Das ist der erste Beitrag. Solange im Kopfbereich `draft: true` steht, ist er nur lokal
(`npm run dev`) sichtbar und wird **nicht** veröffentlicht.

## Code-Blöcke

Code wird beim Build hervorgehoben – ohne JavaScript im Browser:

```ts
function begruessung(name: string): string {
  return `Hallo, ${name}!`;
}

console.log(begruessung('Welt'));
```

Inline-Code geht auch: `npm run build`.

## Bilder und Diagramme

Bilder (PNG, JPG, SVG …) legst du einfach neben den Beitrag in denselben Ordner und bindest sie
relativ ein. Astro optimiert sie beim Build automatisch.

![Ablauf: git push, GitHub Actions, GitHub Pages](./diagramm.svg)

*So kommt ein Beitrag online: Push → Build → Veröffentlichung.*
