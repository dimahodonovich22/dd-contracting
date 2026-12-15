/**
 * Copy of the service pages (/services/<service>/), in page order:
 * header → typical signs → background → how the work is carried out → who we work for →
 * frequently asked questions → related services (same area, then other areas) → contact.
 * Service and area names, summaries and links come from services.ts; the files in this folder add what
 * only the service page shows, one file per service area. A page is built for every service that has
 * an entry there (see pages/services/[service].astro).
 *
 * The texts describe each service in general technical terms. They make no claims about standards,
 * certifications, durations, prices, guarantees or references, and there is no project gallery:
 * DD Contracting has not supplied project photos or references yet.
 * TODO: have DD Contracting check the texts before the site goes live.
 */
import { findService, type Service, type ServiceArea } from '../services';
import type { FaqItem, ServicePageData } from './types';
import { concreteRepairStrengtheningPages } from './concrete-repair-strengthening';
import { floorsCoatingsPages } from './floors-coatings';
import { roofsFacadesWaterproofingPages } from './roofs-facades-waterproofing';
import { researchQualityControlPages } from './research-quality-control';
import { drillingSawingDemolitionPages } from './drilling-sawing-demolition';
import { steelAssemblyPages } from './steel-assembly';
import { roadsGroundworkPages } from './roads-groundwork';

export type { InfoItem, FaqItem, ServicePageData } from './types';

/** All service pages, from the files per service area. */
const servicePages: Record<string, ServicePageData> = {
  ...concreteRepairStrengtheningPages,
  ...floorsCoatingsPages,
  ...roofsFacadesWaterproofingPages,
  ...researchQualityControlPages,
  ...drillingSawingDemolitionPages,
  ...steelAssemblyPages,
  ...roadsGroundworkPages,
};

/**
 * Questions that apply to every service page, answered without facts we do not have (no durations,
 * prices, guarantees or references). They repeat what the homepage already says about the approach.
 */
const commonFaq: FaqItem[] = [
  {
    question: 'Can the building stay in use during the work?',
    answer:
      'Often it can. Many structures remain in use while the work is carried out. How the work is phased, and which areas are closed off and when, is agreed during the preparation, with safety as the starting point.',
  },
  {
    question: 'How is the price determined?',
    answer:
      'Every project is priced on its own. After a site visit and, where needed, measurements or an investigation, you receive a technical proposal and a quotation based on the extent of the work, the method and the access to the structure.',
  },
  {
    question: 'What do you need for a first assessment?',
    answer:
      'The location and type of structure, a description or photos of the damage or the work required, and plans or earlier reports if you have them. With that, we can discuss the next step.',
  },
  {
    question: 'Where do you work?',
    answer: 'DD Contracting takes on projects across Europe.',
  },
];

/** Labels shared by all service pages. */
export const servicePageCopy = {
  allServices: (count: number) => `All ${count} services`,
  signs: { eyebrow: 'Typical signs', title: 'Do you recognise', titleMuted: 'one of these?' },
  steps: { eyebrow: 'How we work', title: 'How the work', titleMuted: 'is carried out.' },
  audience: { eyebrow: 'Who we work for', title: 'For owners, contractors', titleMuted: 'and the public sector.' },
  faq: { eyebrow: 'Questions', title: 'Frequently asked', titleMuted: 'questions.' },
  related: {
    eyebrow: 'Related services',
    title: 'More services',
    titleMuted: 'for the same structure.',
    lead: 'The other services in this area, and services that are often part of the same project.',
    siblings: (areaName: string) => `Also in ${areaName}`,
    combined: 'Often part of the same project',
  },
};

export interface RelatedService {
  service: Service;
  areaName: string;
  text: string;
}

export interface ServicePage extends Omit<ServicePageData, 'related'> {
  service: Service;
  area: ServiceArea;
  /** The other services of the same area, with their own descriptions. */
  siblings: RelatedService[];
  related: RelatedService[];
}

/** Slugs of the services that have a page so far. */
export const servicePageSlugs = Object.keys(servicePages);

/** Everything a service page shows; a wrong slug fails the build. */
export function getServicePage(slug: string): ServicePage {
  const data = servicePages[slug];
  if (!data) throw new Error(`No page content for service: ${slug}`);
  const { service, area } = findService(slug);
  return {
    ...data,
    service,
    area,
    faq: [...data.faq, ...commonFaq],
    siblings: area.services
      .filter((s) => s.slug !== slug)
      .map((s) => ({ service: s, areaName: area.name, text: s.description })),
    related: data.related.map((r) => {
      const found = findService(r.service);
      if (found.area.slug === area.slug) throw new Error(`${r.service} is in the same area as ${slug}: list it as a sibling`);
      return { service: found.service, areaName: found.area.name, text: r.text };
    }),
  };
}
