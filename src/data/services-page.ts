/**
 * Copy of the services overview (/services/), in page order:
 * page header → the seven service areas with their services → recognise your situation → contact.
 * Area and service names, summaries and links come from services.ts; area photos from photos.ts.
 */
import { photos, heroCarParkFloorBeforePlaceholder } from './photos';
import { serviceCount } from './services';
import { pageTitle, checkMeta, primaryCta, formAnchor } from './site';

export const servicesPage = {
  meta: checkMeta({
    title: pageTitle(`${serviceCount} specialist construction services`),
    description:
      'Concrete repair, floors, waterproofing, drilling, steel and groundwork: find the service for your problem. One contractor, for projects across Europe.',
  }),
  hero: {
    eyebrow: 'Services',
    title: `${serviceCount} specialist services,`,
    titleMuted: 'in seven service areas.',
    lead: 'From concrete repair to independent quality control, for projects across Europe. Choose a service area, or start from the problem you see.',
    /** Same frame, two states: on load, "after" is revealed left to right over "before". */
    before: photos.heroCarParkFloorBefore,
    after: photos.heroCarParkFloorAfter,
    beforePlaceholder: heroCarParkFloorBeforePlaceholder,
    alt: 'Underground car park floor: worn, stained concrete with faded bay markings before, a seamless grey coating with fresh white lines after',
    /** Both jump further down this page: to the contact form, and to the problem → service tiles. */
    primary: { label: primaryCta.label, href: formAnchor },
    secondary: { label: 'Start from the problem', href: '#situations' },
  },
  areas: {
    label: 'Service areas',
    /** The sticky row of service areas above the list. */
    navLabel: 'Service areas on this page',
    /** "4 services", shown next to the number of each area. */
    count: (n: number) => `${n} ${n === 1 ? 'service' : 'services'}`,
  },
};
