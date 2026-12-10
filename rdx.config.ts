import { defineConfig } from '@lexibase/rdx'
import Home from './components/home'

export default defineConfig({
  // Served at the root of its own subdomain, tspe.duhnunes.dev: no basePath.
  description:
    'TSPE (Truck Simulator Plugin Extender): the plugin layer that TSPE plugins run on, for American Truck Simulator and Euro Truck Simulator 2.',
  lang: 'en',
  metadata: {
    applicationName: 'TSPE',
    since: 2026,
    metadataBase: 'https://tspe.duhnunes.dev',
    // Icons and the web app manifest come with TSPE's visual identity (not made yet).
  },
  TOC: true,
  search: true,
  navbar: {
    title: 'TSPE',
    actions: {
      // No GitHub link: the source is private; downloads go through /download.
      showToggleMode: true,
    },
  },
  // The landing page at '/': components/home.tsx (download first). It reads
  // the version from vercel.json through release.ts; a mismatch fails the build.
  homepage: {
    enabled: true,
    component: Home,
  },
  theme: {
    defaultTheme: 'dark',
  },
})
