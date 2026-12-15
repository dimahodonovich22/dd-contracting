/**
 * All homepage copy, in page order:
 * Hero → Who we are → Services → Recognise your situation → Our approach → How we work → Contact.
 * Service area names, summaries and links come from services.ts, so they read the same everywhere.
 */
import type { ImageMetadata } from 'astro';
import { photos, heroColumnsBeforePlaceholder, areaPhoto } from './photos';
import { getArea, getService, serviceCount } from './services';
import { routes } from './site';

export interface PhotoItem {
  image: ImageMetadata;
  alt: string;
  eyebrow: string;
  title: string;
  description: string;
  href: string;
  linkLabel: string;
  /** CSS object-position for a better crop. */
  position?: string;
}

/** Homepage card of a service area: the photo comes from photos.ts, the texts from services.ts. */
function areaCard(slug: string): PhotoItem {
  const area = getArea(slug);
  const { image, alt, position } = areaPhoto(slug);
  return {
    image,
    alt,
    position,
    // No-break space before the dot, so a wrapped line never starts with "·".
    eyebrow: area.services.map((s) => s.short).join(' · '),
    title: area.name,
    description: area.intro,
    href: area.href,
    linkLabel: 'View services',
  };
}

export const hero = {
  eyebrow: 'Specialist construction contractor · Europe-wide',
  eyebrowShort: 'Specialist contractor · Europe',
  titleLines: ['Concrete repair', 'that starts with the cause.'],
  lead: 'We find out why a structure is failing, then repair, strengthen and protect it. For building owners, main contractors, industry and the public sector.',
  /** Same frame, two states: on load, "after" is revealed left to right over "before". */
  before: photos.heroColumnsBefore,
  after: photos.heroColumnsAfter,
  beforePlaceholder: heroColumnsBeforePlaceholder,
  alt: 'Concrete columns and beams beneath a raised deck: stained and patched before repair, an even light-grey finish after',
  /** Quick links to the four large service areas, in the same order as on the cards below. */
  areas: [
    'concrete-repair-strengthening',
    'floors-coatings',
    'roofs-facades-waterproofing',
    'investigation-quality-control',
  ].map(getArea),
};

export const intro = {
  eyebrow: 'DD Contracting',
  title: 'Specialist work on concrete structures,',
  titleMuted: 'from the first measurement to the final handover.',
  text: `We repair, strengthen and protect structures, and investigate them before and after the work: ${serviceCount} services in seven service areas, for projects across Europe.`,
  link: { label: 'About DD Contracting', href: routes.about },
  audienceLabel: 'Who we work for',
  audiences: [
    {
      title: 'Building owners & property managers',
      text: 'A damaged structure, a leak or a worn floor? We find the cause, repair it and tell you what can wait.',
    },
    {
      title: 'Main contractors',
      text: 'We join your project for concrete repair, drilling and sawing, floors or waterproofing, and fit our work into your planning.',
    },
    {
      title: 'Industry & the public sector',
      text: 'Production sites, car parks and public buildings. We plan the work around the people and traffic that have to keep moving.',
    },
  ],
};

export const services = {
  eyebrow: 'Our services',
  title: 'Seven service areas,',
  titleMuted: 'one specialist contractor.',
  lead: `${serviceCount} services, from concrete repair to independent quality control. Choose an area, or start from your problem further down.`,
  allLink: { label: `All ${serviceCount} services`, href: routes.services },
  featured: [
    'concrete-repair-strengthening',
    'floors-coatings',
    'roofs-facades-waterproofing',
    'investigation-quality-control',
  ].map(areaCard),
  more: ['drilling-sawing-demolition', 'steel-installation', 'roads-groundwork'].map(areaCard),
};

/** Problem → service: a visitor who does not know the technical term still finds the right page. */
function situation(problem: string, areaSlug: string, serviceSlug?: string) {
  const target = serviceSlug ? getService(areaSlug, serviceSlug) : getArea(areaSlug);
  return { problem, label: target.name, href: target.href };
}

export const situations = {
  eyebrow: 'Recognise your situation',
  title: 'Start from the problem,',
  titleMuted: "we'll find the right service.",
  lead: "You don't need to know the technical term. Pick what you see, and go to the service that deals with it.",
  items: [
    situation('Spalling concrete or exposed reinforcement', 'concrete-repair-strengthening', 'concrete-repair'),
    situation('Cracks, leaks or voids in concrete', 'concrete-repair-strengthening', 'injection-work'),
    situation(
      'A structure that has to carry more load',
      'concrete-repair-strengthening',
      'externally-bonded-reinforcement',
    ),
    situation('A new opening in concrete, for a pipe, door or staircase', 'drilling-sawing-demolition', 'concrete-drilling-sawing'),
    situation('A worn, dusty or unsuitable floor', 'floors-coatings', 'resin-floors'),
    situation('Water in a basement, on a flat roof or through a facade', 'roofs-facades-waterproofing'),
    situation('Damaged asphalt or concrete paving', 'roads-groundwork', 'road-surface-repair'),
    situation('Doubts about the condition of a structure, or about completed work', 'investigation-quality-control'),
  ],
  help: {
    title: 'Not sure which service fits?',
    text: "Send us a few photos and a short description. We'll look at it together.",
  },
};

export const approach = {
  eyebrow: 'Our approach',
  title: 'Investigation and repair,',
  titleMuted: 'from one contractor.',
  titleBreak: true,
  lead: 'We investigate, do the work and check the result. So we start from the real condition of your structure, not from a guess.',
  link: { label: 'More about our approach', href: `${routes.about}#approach` },
  image: photos.approachInspection,
  alt: 'Two inspectors in hard hats checking a cracked concrete column in a car park, one pointing at the damage and one recording it on a tablet',
  principles: [
    {
      title: 'First the cause, then the repair',
      text: 'Measurements show why the damage started. That lets us deal with the cause, and not only with what you can see.',
    },
    {
      title: 'Several trades, one contractor',
      text: 'Repair, drilling and sawing, floors, waterproofing and steelwork from one company. You have fewer parties to coordinate.',
    },
    {
      title: 'Independent quality control',
      text: 'We check completed work against the specification and put the result on paper, also when another contractor did the work.',
    },
    {
      title: 'Buildings that stay in use',
      text: 'Where the work allows it, your building stays open. We plan access, phases and safety with you beforehand.',
    },
  ],
};

export const process = {
  eyebrow: 'How we work',
  title: 'How a project',
  titleMuted: 'unfolds.',
  lead: 'Four clear steps, from your first message to the handover.',
  steps: [
    {
      title: 'You tell us what is going on',
      text: 'Tell us about the structure, the problem and your timing. Together we decide what we need to know before we can advise you.',
    },
    {
      title: 'We look and advise',
      text: 'We visit the site, and measure or investigate where needed. You receive a technical proposal with a quotation.',
    },
    {
      title: 'We do the work',
      text: 'We prepare the site and work as agreed, with attention to safety and to everyone who uses the building.',
    },
    {
      title: 'We check and hand over',
      text: 'We check the result, go through it with you and hand it over with the documentation.',
    },
  ],
};

export const contact = {
  eyebrow: 'Contact',
  title: 'Discuss',
  titleMuted: 'your project.',
  titleBreak: true,
  lead: 'Tell us what you see or what you need. A few photos and a short description are enough to start.',
  checklistTitle: 'What helps us give you a good answer',
  checklist: [
    'Photos of the damage or the area',
    'The location and the type of structure',
    'Plans or earlier reports, if you have them',
  ],
};
