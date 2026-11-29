/**
 * Copy of the service pages (/services/<service>/), in page order:
 * header → typical signs → background → how the work is carried out → who we work for →
 * frequently asked questions → related services (same area, then other areas) → contact.
 * Service and area names, summaries and links come from services.ts; this file adds what only the
 * service page shows. A page is built for every service listed in `servicePages`
 * (see pages/services/[service].astro).
 *
 * The texts describe each service in general technical terms. They make no claims about standards,
 * certifications, durations, prices, guarantees or references, and there is no project gallery:
 * DD Contracting has not supplied project photos or references yet.
 * TODO: have DD Contracting check the texts before the site goes live.
 */
import type { ImageMetadata } from 'astro';
import { photos, workerColumnRepairPlaceholder } from './photos';
import { findService, type Service, type ServiceArea } from './services';

export interface InfoItem {
  title: string;
  text: string;
  /** Optional photo (decorative) as the full background of the card; the text moves to the bottom, on a dark gradient. */
  image?: ImageMetadata;
  /** CSS object-position of that photo. */
  position?: string;
}

interface ServicePageData {
  /** Second, muted line of the H1, under the service name. */
  titleMuted: string;
  hero: {
    image: ImageMetadata;
    /** Data URL of a tiny blurred copy of the photo (photos.ts), shown on the first paint. */
    placeholder: string;
    alt: string;
    position: string;
    positionWide: string;
  };
  /** "Do you recognise one of these?": what a client sees before calling. */
  signs: { lead: string; items: InfoItem[] };
  /** Why the problem arises or what the service involves. */
  background: { eyebrow: string; title: string; titleMuted: string; lead: string; items: InfoItem[] };
  /** The main steps of the work, in order. */
  steps: { lead: string; items: string[] };
  /** Questions specific to this service; the questions in `commonFaq` follow after them. */
  faq: FaqItem[];
  /** Services from other areas that are often part of the same project, by service slug. */
  related: { service: string; text: string }[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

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

const servicePages: Record<string, ServicePageData> = {
  'concrete-repair': {
    titleMuted: 'that tackles the cause.',
    hero: {
      image: photos.workerColumnRepair,
      placeholder: workerColumnRepairPlaceholder,
      alt: 'Worker applying repair mortar to a damaged concrete column with exposed reinforcement in a large concrete hall',
      position: '86% 50%',
      positionWide: '90% 50%',
    },
    signs: {
      lead: 'These are the signs that usually lead to a concrete repair.',
      items: [
        {
          title: 'Spalling concrete',
          text: 'Pieces of concrete come loose from balconies, facades, columns or car park decks.',
          image: photos.signSpallingConcrete,
          position: '45% 50%',
        },
        {
          title: 'Exposed reinforcement',
          text: 'Rusty bars become visible where the concrete cover has fallen away.',
          image: photos.signExposedReinforcement,
          position: '65% 50%',
        },
        {
          title: 'Rust stains and cracks',
          text: 'Brown streaks, and cracks that follow the line of the reinforcement.',
          image: photos.signRustStainsCracks,
          position: '50% 30%',
        },
        {
          title: 'Impact damage',
          text: 'Broken edges and corners on columns, slabs or loading areas.',
          image: photos.signImpactDamage,
          position: '55% 50%',
        },
      ],
    },
    background: {
      eyebrow: 'The cause',
      title: 'Why concrete deteriorates,',
      titleMuted: 'and why the cause matters.',
      lead: 'Most concrete damage starts at the reinforcement inside the concrete, long before it shows on the surface.',
      items: [
        {
          title: 'Corroding reinforcement',
          text: 'Concrete protects its steel reinforcement chemically. Carbonation, or chlorides from de-icing salts or sea air, gradually removes that protection, and the steel starts to corrode.',
        },
        {
          title: 'Rust takes up more space',
          text: 'Corrosion products take up more volume than the steel itself. The pressure cracks the concrete and pushes off the cover, which lets in more water and speeds up the damage.',
        },
        {
          title: 'Repair the cause first',
          text: 'Filling a hole without removing contaminated concrete or treating the reinforcement hides the damage for a while. A lasting repair starts from the cause.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The exact method follows from the assessment of the structure.',
      items: [
        'Assessing the damage and, where needed, investigating its cause: carbonation depth, chloride content and concrete cover.',
        'Removing the deteriorated and contaminated concrete down to sound material.',
        'Cleaning the exposed reinforcement and protecting it against further corrosion.',
        'Rebuilding the original profile with a repair mortar suited to the element and its exposure.',
        'Where needed, a protective coating or impregnation to slow down future deterioration.',
      ],
    },
    faq: [
      {
        question: 'Do you investigate the cause before repairing?',
        answer:
          'Yes, wherever the cause is not clear. Measurements such as carbonation depth, chloride content and concrete cover show why the concrete is deteriorating, so the repair addresses that cause and not only the damage that is visible.',
      },
      {
        question: 'Is a cosmetic repair enough?',
        answer:
          'Usually not when the reinforcement is corroding. Filling the surface without removing contaminated concrete and treating the steel leaves the cause in place, and the damage returns. Whether a lighter repair is enough follows from the assessment.',
      },
    ],
    related: [
      { service: 'concrete-investigation', text: 'Finding the cause of the damage before it is repaired.' },
      { service: 'coatings', text: 'Protecting repaired concrete against moisture, wear and chemicals.' },
      { service: 'waterproofing', text: 'Keeping water away from the structure once it is repaired.' },
      { service: 'quality-control', text: 'A documented check of the completed repair.' },
    ],
  },
};

/**
 * Drafts for the next pages of this service area: typical situations and steps, written together with the
 * concrete repair page. They become full entries in `servicePages` when those pages are built.
 */
export const serviceDrafts: Record<string, { situations: string[]; steps: string[] }> = {
  'externally-bonded-reinforcement': {
    situations: [
      'A change of use that brings higher loads, such as heavier machinery or storage',
      'A new opening in a slab or wall that weakens the surrounding structure',
      'Reinforcement weakened by corrosion, or a shortfall found during an investigation',
    ],
    steps: [
      'The required strengthening follows from a structural calculation.',
      'Preparing the concrete surface: removing weak layers and coatings, repairing defects and levelling.',
      'Bonding the carbon or aramid fibre strips or fabrics, or the steel plates, with a structural adhesive.',
      'Checking the bond and finishing the surface as required.',
    ],
  },
  'injection-work': {
    situations: [
      'Cracks in load-bearing elements that have to transfer forces again',
      'Water seeping through cracks or construction joints in basements, tanks or tunnels',
      'Voids or honeycombing in concrete, or cavities behind a structure',
    ],
    steps: [
      'Mapping the cracks or leaks and choosing the resin: epoxy to bond structurally, PU or acrylate to seal against water.',
      'Setting injection packers along the crack and, where needed, sealing its surface.',
      'Injecting the resin under controlled pressure until the crack or void is filled.',
      'Removing the packers and finishing the surface.',
    ],
  },
  grouting: {
    situations: [
      'Machines, steel column base plates or bearings that need full, even support',
      'Worn or cracked grout under existing equipment',
      'Anchor bolt pockets and recesses that have to be filled',
    ],
    steps: [
      'Cleaning and pre-wetting the substrate, and setting tight formwork around the base plate.',
      'Mixing the non-shrink grout and pouring it from one side, so that no air is trapped.',
      'Curing the grout and removing the formwork once it has hardened.',
    ],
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
