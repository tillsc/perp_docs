import { defineConfig } from 'astro/config'

import starlight from '@astrojs/starlight';

// Astro config for GitHub Pages + custom domain docs.perp.de
// Since you use docs.perp.de as the site root, no base subpath is required.
export default defineConfig({
  site: 'https://docs.perp.de/',
  trailingSlash: 'never', // good default for Pages
  integrations: [
    starlight({
      title: 'Dokumentation perp.de',
      locales: {
        root: { label: 'Deutsch', lang: 'de' },
      },
    }),
  ],
})