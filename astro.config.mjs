import cloudflare from '@astrojs/cloudflare'
import shipyard from '@levino/shipyard-base'
import shipyardDocs from '@levino/shipyard-docs'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'astro/config'
import appCss from './src/styles/app.css?url'

// Läuft als Cloudflare Worker (siehe wrangler.jsonc). Alle Seiten werden beim Build
// vorgerendert; nur das Umfrage-Ergebnis (src/pages/api/zeit.ts) läuft zur Laufzeit.
export default defineConfig({
  site: 'https://go-ag.levinkeller.de',
  adapter: cloudflare({
    // Die Kifu-PDFs werden beim Build mit dem typst-Binary erzeugt (node:child_process).
    prerenderEnvironment: 'node',
    // Keine Bildverarbeitung und keine Sessions nötig, also auch keine
    // automatisch angelegten IMAGES- und SESSION-Bindings.
    imageService: 'passthrough',
  }),
  session: false,
  vite: { plugins: [tailwindcss()] },
  // /infos zeigt auf „Über die Go-AG“. Alte Docusaurus-Adressen leiten auf die
  // neuen um (Links von der Schul-Webseite).
  redirects: {
    '/infos': '/infos/ueber-die-ag',
    '/spielmaterial': '/infos/spielmaterial',
    '/online-go': '/infos/online-go',
    '/kifu': '/infos/kifu',
    // Beendete Terminumfrage (Link aus der Elternmail)
    '/zeit': '/infos/ueber-die-ag',
  },
  integrations: [
    shipyard({
      css: appCss,
      brand: 'Go-AG',
      title: 'Go-AG Freie Waldorfschule Hannover-Maschsee',
      tagline: 'Das ostasiatische Strategiespiel Go lernen und spielen',
      locale: 'de',
      onBrokenLinks: 'throw',
      navigation: {
        infos: { label: 'Informationen', href: '/infos/ueber-die-ag' },
        impressum: { label: 'Impressum', href: '/impressum' },
      },
      footer: {
        style: 'dark',
        links: [
          {
            title: 'Informationen',
            items: [
              { label: 'Über die Go-AG', to: '/infos/ueber-die-ag' },
              { label: 'Spielmaterial', to: '/infos/spielmaterial' },
              { label: 'Online Go', to: '/infos/online-go' },
              { label: 'Partieprotokoll', to: '/infos/kifu' },
            ],
          },
          {
            title: 'Rechtliches',
            items: [{ label: 'Impressum', to: '/impressum' }],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} Levin Keller. Go-AG Freie Waldorfschule Hannover-Maschsee.`,
      },
    }),
    shipyardDocs({
      routeBasePath: 'infos',
      editUrl: 'https://github.com/levino/go-ag/edit/main/infos',
    }),
  ],
})
