/**
 * Copy of the service pages (/services/<service>/), in page order:
 * header → typical signs or situations → background → the steps of the work → what it means per client group →
 * frequently asked questions → related services (same area, then other areas) → contact.
 * Service and area names, summaries and links come from services.ts; the files in this folder add what
 * only the service page shows, one file per service area. A page is built for every service that has
 * an entry there (see pages/services/[service].astro).
 *
 * Voice: "we" for DD Contracting and "you" for the client, short sentences, no stock phrases repeated from
 * page to page. The texts describe each service in general technical terms. They make no claims about standards,
 * certifications, durations, prices, guarantees or references, and there is no project gallery:
 * DD Contracting has not supplied project photos or references yet.
 * TODO: have DD Contracting check the texts before the site goes live.
 */
import { findService, type Service, type ServiceArea } from '../services';
import { intro } from '../home';
import { pageTitle, checkMeta } from '../site';
import type { FaqItem, InfoItem, ServicePageData } from './types';
import { concreteRepairStrengtheningPages } from './concrete-repair-strengthening';
import { floorsCoatingsPages } from './floors-coatings';
import { roofsFacadesWaterproofingPages } from './roofs-facades-waterproofing';
import { investigationQualityControlPages } from './investigation-quality-control';
import { drillingSawingDemolitionPages } from './drilling-sawing-demolition';
import { steelInstallationPages } from './steel-installation';
import { roadsGroundworkPages } from './roads-groundwork';

export type { InfoItem, FaqItem, ServicePageData } from './types';

/** All service pages, from the files per service area. */
const servicePages: Record<string, ServicePageData> = {
  ...concreteRepairStrengtheningPages,
  ...floorsCoatingsPages,
  ...roofsFacadesWaterproofingPages,
  ...investigationQualityControlPages,
  ...drillingSawingDemolitionPages,
  ...steelInstallationPages,
  ...roadsGroundworkPages,
};

/**
 * Questions that apply to every service page, answered without facts we do not have (no durations,
 * prices, guarantees or references). Kept short: they are the same on all pages. The contact page uses
 * some of them too.
 */
export const commonQuestions = {
  inUse: {
    question: 'Can the building stay in use during the work?',
    answer:
      'Often it can. Before we start, we agree with you which areas have to close and when, and we split the work into phases where that helps.',
  },
  cost: {
    question: 'What will it cost?',
    answer:
      'That depends on the extent of the work, the method and how easily we can reach it. After a site visit, and measurements where needed, you receive a technical proposal with a quotation.',
  },
  toStart: {
    question: 'What do you need from me to start?',
    answer:
      'The location, a short description and a few photos are enough for a first conversation. Plans or earlier reports help, if you have them.',
  },
  where: {
    question: 'Where do you work?',
    answer: 'We take on projects across Europe.',
  },
} satisfies Record<string, FaqItem>;

/** Labels shared by all service pages. */
export const servicePageCopy = {
  hero: {
    secondary: 'See how we work',
    /** Below the buttons: what happens after you get in touch. No response time until DD confirms one. */
    note: "Tell us what you see or need. We'll discuss it with you and agree whether a site visit is needed.",
  },
  signs: {
    signs: {
      eyebrow: 'Typical signs',
      title: 'Do you recognise',
      titleMuted: 'one of these?',
      /** Band under the cards; its button has the label of the page itself (`cta`). */
      band: {
        title: 'See one of these?',
        text: "Send us a photo and a short description. We'll look at it together.",
      },
    },
    situations: {
      eyebrow: 'When you need it',
      title: 'Does this sound',
      titleMuted: 'like your project?',
      band: {
        title: 'Recognise your situation?',
        text: 'Tell us what you need. Photos or drawings help, but a short description is enough.',
      },
    },
  },
  steps: { eyebrow: 'How we work', title: 'What we do,', titleMuted: 'step by step.' },
  audience: { eyebrow: 'Who we work for', title: 'What it means', titleMuted: 'for your project.' },
  faq: {
    eyebrow: 'Questions',
    title: 'Frequently asked',
    titleMuted: 'questions.',
    cta: {
      title: "Don't see your question?",
      text: "Ask us. You don't have to be ready to start.",
      label: 'Ask your question',
    },
  },
  related: {
    eyebrow: 'Related services',
    title: 'More services',
    titleMuted: 'for the same structure.',
    lead: 'Work on a structure rarely stops at one service. These often go together.',
    siblings: (areaName: string) => `Also in ${areaName}`,
    combined: 'Often part of the same project',
  },
};

export interface RelatedService {
  service: Service;
  areaName: string;
  text: string;
}

export interface ServicePage extends Omit<ServicePageData, 'related' | 'audiences'> {
  service: Service;
  area: ServiceArea;
  /** The three client groups of the homepage, with what this service means for each of them. */
  audiences: InfoItem[];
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
  const meta = checkMeta({ title: pageTitle(data.meta.title), description: data.meta.description });
  const { owners, contractors, industry } = data.audiences;
  return {
    ...data,
    meta,
    service,
    area,
    audiences: [owners, contractors, industry].map((text, i) => ({ title: intro.audiences[i].title, text })),
    faq: [...data.faq, ...Object.values(commonQuestions)],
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
