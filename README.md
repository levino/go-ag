# Go-AG Freie Waldorfschule Hannover Maschsee

Webseite der Go-AG der FWS Hannover Maschsee: <https://go-ag.levinkeller.de>

Gebaut mit [Astro](https://astro.build/) und [shipyard](https://shipyard.levinkeller.de/).

## Entwicklung

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

Erzeugt den Worker in `dist/` (statische Seiten in `dist/client`, Worker in `dist/server`).
Vorher installiert `npm run build` das [Typst](https://typst.app/)-Binary, mit dem die
Partieprotokolle (`kifu*.typ`) als PDF gebaut werden.

`npm run check` erzeugt die Binding-Typen (`wrangler types`) und prüft alles mit `astro check`.

Lokal im Worker-Runtime testen:

```bash
npm run build && npm run preview
```

## Inhalte

- `src/pages/index.astro` – Startseite
- `infos/` – Informationsseiten (Über die AG, Spielmaterial, Online-Go, Partieprotokoll)
- `src/pages/impressum.md` – Impressum und Datenschutz
- `src/pages/kifu/[file].ts` – baut die Partieprotokoll-PDFs aus `kifu*.typ`
- `flyer/` – Werbeflyer (Typst), siehe `flyer/README.md`

## Deployment (Cloudflare Workers)

Die Seite läuft als Cloudflare Worker `go-ag` (Konfiguration in `wrangler.jsonc`). Alle Seiten
werden beim Build vorgerendert.

### Einmalig einrichten

1. **Worker mit GitHub verbinden:** *Workers & Pages* → *Create* → *Import a repository* →
   `levino/go-ag`. Build command `npm run build`, Deploy command `npx wrangler deploy`.

2. **Domain umziehen:** `go-ag.levinkeller.de` im alten Pages-Projekt entfernen und beim Worker
   unter *Settings* → *Domains & Routes* als Custom Domain eintragen. Danach das Pages-Projekt
   löschen.

## Lizenz

Siehe [LICENSE](LICENSE).
