# Blog

Astro-Blog, veröffentlicht unter https://jhnns-lng.github.io

## Befehle

| Befehl            | Wirkung                                             |
| ----------------- | --------------------------------------------------- |
| `npm install`     | Abhängigkeiten installieren                         |
| `npm run dev`     | Lokaler Server auf `localhost:4321` (inkl. Entwürfe) |
| `npm run build`   | Seite nach `./dist/` bauen (ohne Entwürfe)          |
| `npm run preview` | Gebaute Seite lokal ansehen                         |

## Neuen Beitrag schreiben

1. Ordner `src/content/blog/<slug>/` anlegen, darin `index.md` (oder `index.mdx`).
2. Frontmatter:
   ```yaml
   ---
   title: 'Titel'
   description: 'Kurzbeschreibung'
   pubDate: 2026-12-24
   draft: true        # entfernen bzw. false setzen zum Veröffentlichen
   # heroImage: ./titelbild.jpg
   # heroImageAlt: 'Beschreibung des Bildes'
   ---
   ```
3. Bilder/Diagramme in denselben Ordner legen und mit `![Alt-Text](./bild.png)` einbinden.
4. Committen und auf `main` pushen – GitHub Actions baut und veröffentlicht automatisch.

## Anpassen

- Titel, Beschreibung, Name: `src/consts.ts`
- Impressum / Datenschutz: `src/pages/impressum.astro`, `src/pages/datenschutz.astro`
- Design: `src/styles/global.css`

Datenschutz: keine Webfonts, keine Cookies, kein Tracking, keine externen Ressourcen.
