// @ts-check
import { defineConfig } from 'astro/config';

/*
 * Preview on GitHub Pages (https://dimahodonovich22.github.io/dd-contracting/).
 * Only for a build with GITHUB_PAGES=true; locally the site stays at "/".
 * TODO: set `site` to DD Contracting's final domain once it is confirmed
 * (needed for canonical URLs, Open Graph and a sitemap).
 */
const pages = process.env.GITHUB_PAGES === 'true';

// https://astro.build/config
export default defineConfig({
  ...(pages ? { site: 'https://dimahodonovich22.github.io', base: '/dd-contracting' } : {}),
  trailingSlash: 'ignore',
  devToolbar: { enabled: false },
});
