/**
 * All homepage copy, in page order:
 * Hero → Who we are → Services → Recognise your situation → Our approach → How we work → Contact.
 * Service area names, summaries and links come from services.ts, so they read the same everywhere.
 */
import type { ImageMetadata } from 'astro';
import { photos, heroColumnsBeforePlaceholder } from './photos';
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

/** Homepage card of a service area: the photo is set here, the texts come from services.ts. */
function areaCard(slug: string, image: ImageMetadata, alt: string, position?: string): PhotoItem {
  const area = getArea(slug);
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
  titleLines: ['Built on insight.', 'Delivered with precision.'],
  lead: 'Specialist repair, strengthening and protection of structures — backed by technical research and independent quality control.',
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
    'research-quality-control',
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
      text: 'A damaged or ageing structure, a leak or a worn floor: we find the cause and carry out a lasting repair.',
    },
    {
      title: 'Main contractors',
      text: 'A specialist subcontractor for concrete repair, drilling and sawing, floors and waterproofing within your project.',
    },
    {
      title: 'Industry & the public sector',
      text: 'Production and logistics sites, car parks and public buildings, often while they stay in use.',
    },
  ],
};

export const services = {
  eyebrow: 'Our services',
  title: 'Seven service areas,',
  titleMuted: 'one specialist contractor.',
  lead: `${serviceCount} specialist services, from concrete repair to independent quality control. Choose an area to see its services and the situations it covers.`,
  allLink: { label: `All ${serviceCount} services`, href: routes.services },
  featured: [
    areaCard(
      'concrete-repair-strengthening',
      photos.areaConcreteRepair,
      'Worker in a hard hat smoothing fresh repair mortar onto a concrete wall with a steel trowel',
      '50% 40%',
    ),
    areaCard(
      'floors-coatings',
      photos.areaFloorsCoatings,
      'Worker in a respirator spreading a grey resin coating across a garage floor with a squeegee',
      '40% 50%',
    ),
    areaCard(
      'roofs-facades-waterproofing',
      photos.areaWaterproofing,
      'Roofers in hard hats laying and torching bituminous membrane across a large flat roof',
      '100% 50%',
    ),
    areaCard(
      'research-quality-control',
      photos.areaResearch,
      'Gloved hand on a pressure-type air meter used to test fresh concrete on site',
      '45% 50%',
    ),
  ],
  more: [
    areaCard(
      'drilling-sawing-demolition',
      photos.areaDrillingSawing,
      'Diamond core drill mounted on a concrete wall, with a drilled-out core and a finished opening beside it',
      '45% 50%',
    ),
    areaCard('steel-assembly', photos.areaSteel, 'Steel frame of a building under construction against a blue sky'),
    areaCard('roads-groundwork', photos.areaGroundwork, 'Excavator digging a foundation trench', '45% 50%'),
  ],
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
  lead: 'Most projects begin with something that is visibly wrong. Find your situation and the service that addresses it.',
  items: [
    situation('Spalling concrete or exposed reinforcement', 'concrete-repair-strengthening', 'concrete-repair'),
    situation('Cracks, leaks or voids in concrete', 'concrete-repair-strengthening', 'injection-work'),
    situation(
      'A structure that has to carry more load',
      'concrete-repair-strengthening',
      'externally-bonded-reinforcement',
    ),
    situation('A new opening or penetration in concrete', 'drilling-sawing-demolition', 'concrete-drilling-sawing'),
    situation('A worn, dusty or unsuitable floor', 'floors-coatings', 'resin-floors'),
    situation('Water in a basement, on a flat roof or through a facade', 'roofs-facades-waterproofing'),
    situation('Damaged asphalt or concrete paving', 'roads-groundwork', 'road-surface-repair'),
    situation('Doubts about the condition of a structure, or about completed work', 'research-quality-control'),
  ],
  help: {
    title: 'Not sure which service fits?',
    text: "Describe your situation and we'll look at it together.",
  },
};

export const approach = {
  eyebrow: 'Our approach',
  title: 'Execution',
  titleMuted: 'and investigation.',
  titleBreak: true,
  lead: 'DD Contracting combines specialist execution with research, inspection and independent quality control, so every intervention starts from the actual condition of the structure.',
  link: { label: 'More about our approach', href: `${routes.about}#approach` },
  image: photos.approachInspection,
  alt: 'Two inspectors in hard hats checking a cracked concrete column in a car park, one pointing at the damage and one recording it on a tablet',
  principles: [
    {
      title: 'Diagnosis before intervention',
      text: 'Measurements and concrete investigation show the cause of the damage, so the repair addresses that cause and not only what is visible.',
    },
    {
      title: 'Several disciplines, one contractor',
      text: 'Repair, drilling and sawing, floors, waterproofing and steelwork from a single contractor: fewer interfaces on projects that combine them.',
    },
    {
      title: 'Independent quality control',
      text: 'A documented check of completed work, including work carried out by others.',
    },
    {
      title: 'Buildings that stay in use',
      text: 'Many structures remain in use during the work. Safety and day-to-day use are part of how the work is prepared, not an afterthought.',
    },
  ],
};

export const process = {
  eyebrow: 'How we work',
  title: 'How a project',
  titleMuted: 'unfolds.',
  lead: 'A clear four-step approach, from your first question to handover.',
  steps: [
    {
      title: 'Discuss the project',
      text: 'You explain your question, the context and the timeline you have in mind. Together we determine what information and which investigations are needed.',
    },
    {
      title: 'Analysis & proposal',
      text: 'After a site visit and, where needed, measurements or investigation, we prepare a technical proposal and a quotation.',
    },
    {
      title: 'Execution',
      text: 'The work is prepared and carried out using the agreed method, with attention to safety and to the continued use of the building.',
    },
    {
      title: 'Inspection & handover',
      text: 'We check the result, review it with you and hand over the work together with the accompanying documentation.',
    },
  ],
};

export const contact = {
  eyebrow: 'Contact',
  title: 'Discuss',
  titleMuted: 'your project.',
  titleBreak: true,
  lead: 'Tell us briefly what it is about. We will contact you to discuss your question and a possible approach.',
  checklistTitle: 'What helps with a first assessment',
  checklist: [
    'The location and type of structure',
    'A description of the damage or the work required',
    'Plans, photos or earlier reports, if available',
  ],
};
