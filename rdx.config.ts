import { defineConfig } from '@lexibase/rdx'
import { i18n } from '@lexibase/rdx-i18n'
import { changelog } from '@lexibase/rdx-changelog'

export default defineConfig({
  // Served at the root of its own subdomain, tspe.duhnunes.dev: no basePath.
  description:
    'TSPE (Truck Simulator Plugin Extender): the plugin layer that TSPE plugins run on, for American Truck Simulator and Euro Truck Simulator 2.',
  lang: 'en',
  metadata: {
    applicationName: 'TSPE',
    since: 2026,
    metadataBase: 'https://tspe.duhnunes.dev',
    // Made from brand/tspe_logo_ex.png and brand/tspe_banner.png: logo.svg and
    // banner.svg are the vector versions; the PNGs and favicon.ico are rendered
    // from them.
    icons: {
      icon: [
        { url: '/logo.svg', type: 'image/svg+xml' },
        { url: '/icon-96.png', sizes: '96x96', type: 'image/png' },
      ],
      shortcut: '/favicon.ico',
      apple: '/apple-touch-icon.png',
    },
    manifest: '/site.webmanifest',
    openGraph: {
      type: 'website',
      siteName: 'TSPE',
      images: [{ url: '/social-preview.png', width: 1200, height: 630, alt: 'TSPE' }],
    },
    twitter: {
      card: 'summary_large_image',
      images: ['/social-preview.png'],
    },
  },
  TOC: true,
  search: true,
  navbar: {
    // The logo already reads TSPE: no text beside it.
    title: '',
    logo: '/logo.svg',
    actions: {
      // No GitHub link: the source is private; downloads go through /download.
      showToggleMode: true,
    },
  },
  // The landing page at '/': components/home.tsx (download first), translated
  // through locale/<code>/home.json. It reads the version from vercel.json
  // through release.ts; a mismatch fails the build.
  homepage: {
    enabled: true,
    translations: true,
  },
  theme: {
    defaultTheme: 'dark',
  },
  // Content languages: English is the original in docs/; the translations live
  // in locale/<code>/docs/. The 1.0 site was translated in full; after that only
  // English is updated, and the community translates the rest (locale/README.md).
  plugins: [
    i18n({
      locales: [
        { code: 'en', label: 'English' },
        { code: 'pt-BR', label: 'Português (Brasil)' },
        { code: 'es', label: 'Español' },
        { code: 'cs', label: 'Čeština' },
        { code: 'de', label: 'Deutsch' },
        { code: 'ru', label: 'Русский' },
        { code: 'fr', label: 'Français' },
      ],
      contributionUrl: 'https://github.com/duhnunes/tspe-releases/tree/main/locale',
    }),
    // Release notes in changelog/, one file per version, written in English only.
    changelog(),
  ],
})
