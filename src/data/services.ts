/**
 * DD Contracting's full range: 19 services in 7 service areas. All descriptions are DD's own texts.
 * The order is the order used everywhere on the site (menus, homepage, footer, form): the first
 * four are shown as large cards on the homepage, the other three as compact ones.
 * Each area is a section of the services overview (areaUrl); each service has its own page (serviceUrl).
 */
import { areaUrl, serviceUrl } from './site';

export interface Service {
  slug: string;
  name: string;
  /** Short form for compact lists, such as the line above a homepage card. */
  short: string;
  description: string;
  href: string;
}

export interface ServiceArea {
  slug: string;
  name: string;
  /** Short form for compact navigation, such as the sticky row of service areas on /services/. */
  short: string;
  /** One-sentence summary, used on cards and at the top of the area's page. */
  intro: string;
  services: Service[];
  href: string;
}

type AreaData = Omit<ServiceArea, 'href' | 'services'> & { services: Omit<Service, 'href'>[] };

const areas: AreaData[] = [
  {
    slug: 'concrete-repair-strengthening',
    name: 'Concrete repair & strengthening',
    short: 'Concrete repair',
    intro:
      'Durable repair of deteriorated or damaged concrete structures, and greater load-bearing capacity where the structure requires it.',
    services: [
      {
        slug: 'concrete-repair',
        name: 'Concrete repair',
        short: 'Concrete repair',
        description:
          'Removing deteriorated concrete, treating the reinforcement and rebuilding the profile with repair mortars.',
      },
      {
        slug: 'externally-bonded-reinforcement',
        name: 'Externally bonded reinforcement',
        short: 'Bonded reinforcement',
        description:
          'Additional load-bearing capacity with bonded carbon or aramid fibre strips or fabrics, or with steel plates.',
      },
      {
        slug: 'injection-work',
        name: 'Injection work',
        short: 'Injection',
        description:
          'Structurally bonding or sealing cracks, and filling leaks and voids with epoxy, PU or acrylate resins.',
      },
      {
        slug: 'grouting',
        name: 'Grouting',
        short: 'Grouting',
        description: 'Non-shrink grouting under machine foundations, column bases and bearings.',
      },
    ],
  },
  {
    slug: 'floors-coatings',
    name: 'Floors & coatings',
    short: 'Floors & coatings',
    intro: 'Seamless PU and epoxy floors and protective coatings, always applied to a properly prepared substrate.',
    services: [
      {
        slug: 'resin-floors',
        name: 'PU and epoxy resin floors',
        short: 'Resin floors',
        description: 'Seamless synthetic resin floors for production and storage areas, car parks and interiors.',
      },
      {
        slug: 'coatings',
        name: 'Coatings',
        short: 'Coatings',
        description: 'Protective layers for concrete, steel and masonry against wear, moisture and chemical exposure.',
      },
      {
        slug: 'surface-blasting',
        name: 'Surface blasting',
        short: 'Surface blasting',
        description: 'Sand, grit, water or shot blasting to clean a surface, so that the next layer bonds well.',
      },
    ],
  },
  {
    slug: 'roofs-facades-waterproofing',
    name: 'Roofs, facades & waterproofing',
    short: 'Roofs & waterproofing',
    intro:
      'Protecting basements, flat roofs, facades and joints against water and moisture, and technically renewing facades.',
    services: [
      {
        slug: 'waterproofing',
        name: 'Waterproofing',
        short: 'Waterproofing',
        description: 'Protecting basements and structures against water ingress and rising damp.',
      },
      {
        slug: 'roofing',
        name: 'Roofing',
        short: 'Roofing',
        description: 'Renewing and waterproofing flat roofs, roof terraces and roof edges.',
      },
      {
        slug: 'facade-renovation',
        name: 'Facade renovation',
        short: 'Facades',
        description: 'Cleaning, repairing and, where required, insulating facades with respect for their character.',
      },
      {
        slug: 'joint-sealing',
        name: 'Joint sealing',
        short: 'Joint sealing',
        description: 'Elastic and rigid joint seals in silicone or epoxy, including expansion joints.',
      },
    ],
  },
  {
    slug: 'investigation-quality-control',
    name: 'Investigation & quality control',
    short: 'Investigation',
    intro:
      'Concrete investigations and inspections as the basis for a well-founded repair plan, and independent inspection of completed work.',
    services: [
      {
        slug: 'concrete-investigation',
        name: 'Concrete investigation and inspection',
        short: 'Concrete investigation',
        description:
          'Inspection, core sampling and measurements such as carbonation depth and concrete cover, translated into a repair proposal.',
      },
      {
        slug: 'quality-control',
        name: 'Independent quality control',
        short: 'Quality control',
        description: 'Documented inspection of completed work, including work carried out by third parties.',
      },
    ],
  },
  {
    slug: 'drilling-sawing-demolition',
    name: 'Drilling, sawing & demolition',
    short: 'Drilling & sawing',
    intro: 'Openings, penetrations and selective demolition in concrete and reinforced concrete.',
    services: [
      {
        slug: 'concrete-drilling-sawing',
        name: 'Concrete drilling and sawing',
        short: 'Drilling & sawing',
        description: 'Core drilling and wall or floor sawing for openings and penetrations in (reinforced) concrete.',
      },
      {
        slug: 'demolition',
        name: 'Demolition',
        short: 'Demolition',
        description: 'Controlled, selective demolition of structural elements, including inside existing buildings.',
      },
    ],
  },
  {
    slug: 'steel-installation',
    name: 'Steel & installation',
    short: 'Steel & installation',
    intro: 'Load-bearing steel structures, and the installation of steel and building elements on site.',
    services: [
      {
        slug: 'steel-structures',
        name: 'Steel structures',
        short: 'Steel structures',
        description: 'Load-bearing steel structures, from technical design to installation.',
      },
      {
        slug: 'installation-work',
        name: 'Installation work',
        short: 'Installation',
        description: 'Installing steel and building elements on site.',
      },
    ],
  },
  {
    slug: 'roads-groundwork',
    name: 'Roads & groundwork',
    short: 'Roads & groundwork',
    intro: 'Groundwork and excavation, and the repair of asphalt and concrete pavements.',
    services: [
      {
        slug: 'groundwork-excavation',
        name: 'Groundwork and excavation',
        short: 'Groundwork',
        description: 'Excavating and backfilling for foundations, construction pits and trenches.',
      },
      {
        slug: 'road-surface-repair',
        name: 'Road surface repair',
        short: 'Road surface repair',
        description: 'Local repair of asphalt and concrete pavements.',
      },
    ],
  },
];

export const serviceAreas: ServiceArea[] = areas.map((area) => ({
  ...area,
  href: areaUrl(area.slug),
  services: area.services.map((s) => ({ ...s, href: serviceUrl(s.slug) })),
}));

export const serviceCount = serviceAreas.reduce((total, a) => total + a.services.length, 0);

// Service pages live at /services/<service>/, so a service slug may be used only once (and never as an area slug).
const slugs = serviceAreas.flatMap((a) => [a.slug, ...a.services.map((s) => s.slug)]);
const duplicate = slugs.find((s, i) => slugs.indexOf(s) !== i);
if (duplicate) throw new Error(`Slug used twice in services.ts: ${duplicate}`);

/** A service by its slug alone, together with its area; a typo fails the build. */
export function findService(slug: string): { service: Service; area: ServiceArea } {
  for (const area of serviceAreas) {
    const service = area.services.find((s) => s.slug === slug);
    if (service) return { service, area };
  }
  throw new Error(`Unknown service: ${slug}`);
}

/** A service area by slug; a typo fails the build instead of producing a dead link. */
export function getArea(slug: string): ServiceArea {
  const area = serviceAreas.find((a) => a.slug === slug);
  if (!area) throw new Error(`Unknown service area: ${slug}`);
  return area;
}

/** A single service by area and slug, with the same build-time check. */
export function getService(areaSlug: string, slug: string): Service {
  const service = getArea(areaSlug).services.find((s) => s.slug === slug);
  if (!service) throw new Error(`Unknown service: ${areaSlug}/${slug}`);
  return service;
}
