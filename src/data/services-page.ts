/**
 * Copy of the services overview (/services/), in page order:
 * page header → the seven service areas with their services → recognise your situation → contact.
 * Area and service names, summaries and links come from services.ts; area photos from photos.ts.
 */
import { photos, heroCarParkFloorBeforePlaceholder } from './photos';
import { serviceCount } from './services';
import { site, primaryCta, formAnchor } from './site';

export const servicesPage = {
  meta: {
    title: `Services — ${site.name}`,
    description: `${serviceCount} specialist services in seven service areas: concrete repair and strengthening, floors and coatings, roofs, facades and waterproofing, research and quality control, drilling and sawing, steelwork and groundwork. For projects across Europe.`,
  },
  hero: {
    eyebrow: 'Services',
    title: `${serviceCount} specialist services,`,
    titleMuted: 'in seven service areas.',
    lead: 'From concrete repair to independent quality control, for projects across Europe. Choose a service area below, or start from the problem you are facing.',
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
    link: 'View service area',
  },
};
