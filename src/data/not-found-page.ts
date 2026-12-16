/**
 * Copy of the 404 page: page header with the main ways on → find your situation (from home.ts).
 * GitHub Pages and most other hosts show /404.html for every address that does not exist.
 */
import { photos, signSpallingConcretePlaceholder } from './photos';
import { serviceCount } from './services';
import { pageTitle, checkMeta, primaryCta, routes } from './site';

export const notFoundPage = {
  meta: checkMeta({
    title: pageTitle('Page not found'),
    description: 'This page does not exist or has moved. Go to the homepage, find the right service or tell us what you are looking for.',
  }),
  hero: {
    eyebrow: 'Page not found (404)',
    title: 'This page does not exist.',
    titleMuted: 'The rest of the site does.',
    lead: 'The address may be misspelt, or the page has moved. Go to the homepage, or find your problem below.',
    image: photos.signSpallingConcrete,
    placeholder: signSpallingConcretePlaceholder,
    position: '60% 50%',
    positionWide: '50% 60%',
    links: {
      home: { label: 'Go to the homepage', href: routes.home },
      services: { label: `All ${serviceCount} services`, href: routes.services },
    },
  },
  /** There is no form on this page, so the band under the situations opens the contact page. */
  contact: { label: primaryCta.label, href: routes.contact },
};
