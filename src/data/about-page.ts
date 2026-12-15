/**
 * Copy of the about page (/about/), in page order:
 * header → who we are and who we work for → our approach (four principles) → who does what → contact.
 * The titles of the client groups, principles and steps come from home.ts; the texts here go one level
 * deeper, so the page does not repeat the homepage.
 *
 * Only what DD Contracting has confirmed. Not on the page, because it has not been supplied: founding
 * year, team, size, projects, clients, certificates, insurance, countries and contact person.
 * TODO: add these once DD Contracting supplies them; they are what visitors look for on this page.
 */
import { photos, workConcreteStructuresPlaceholder } from './photos';
import { approach, intro, process } from './home';
import { findService, serviceCount } from './services';
import { pageTitle, checkMeta, primaryCta, formAnchor, routes } from './site';

interface Principle {
  title: string;
  text: string;
  /** What the client gets out of it. */
  result: string;
  link: { label: string; href: string };
}

const serviceLink = (slug: string) => {
  const { service } = findService(slug);
  return { label: service.short, href: service.href };
};

const principles: Omit<Principle, 'title'>[] = [
  {
    text: 'A patch over rusting steel comes loose again. So we first find out what is going on. Sometimes a close look is enough. Sometimes we measure, for example how deep the concrete has lost its protection, or how much concrete still covers the steel.',
    result: 'You pay for the repair your structure needs, not for one that hides the problem.',
    link: serviceLink('concrete-investigation'),
  },
  {
    text: 'A car park deck can need concrete repair, new joints and a new floor. With separate companies, each one waits for the one before. We plan those steps as one job.',
    result: 'You have fewer parties to coordinate, and one contractor to call.',
    link: { label: `All ${serviceCount} services`, href: routes.services },
  },
  {
    text: 'Much of this work disappears from view: under a coating, behind a wall or below ground. We check it against the specification while it can still be seen, and put the result on paper. We also do this for work by other contractors.',
    result: 'You know what was done, and you can show it later.',
    link: serviceLink('quality-control'),
  },
  {
    text: 'People live behind the facade, cars need the car park, production has to run. Before we start, we agree with you which areas close, how people get around the work, and how we limit dust and noise.',
    result: 'You can tell tenants, staff and visitors beforehand what to expect.',
    link: { label: 'Who does what', href: '#how-we-work' },
  },
];

const audienceTexts = [
  'You are responsible for the building, but you do not have to be a technician. We explain in plain language what is wrong, what has to be done now and what can wait.',
  'You need a specialist who fits into your planning. We take on a defined part of the work, and tell you beforehand what we need from the trades before us.',
  'You need the site to keep running, and a record of what has been done. We plan the work in phases and document it.',
];

const roles = [
  {
    we: 'We read your request, and call or email you to discuss it.',
    you: 'A short description, the location and a few photos.',
  },
  {
    we: 'We visit the site, measure or investigate where needed, and send you a technical proposal with a quotation.',
    you: 'Access to the structure, and plans or earlier reports if you have them.',
  },
  {
    we: 'We prepare the site, protect what has to stay clean and work as agreed.',
    you: 'Clear agreements about access, working hours and who uses the building.',
  },
  {
    we: 'We check the result, go through it with you and hand over the documentation.',
    you: 'Time for a walk round together, and your questions.',
  },
];

// The texts here belong to the titles in home.ts, one by one.
if (
  principles.length !== approach.principles.length ||
  audienceTexts.length !== intro.audiences.length ||
  roles.length !== process.steps.length
) {
  throw new Error('about-page.ts: every principle, client group and step in home.ts needs its own text here');
}

export const aboutPage = {
  meta: checkMeta({
    title: pageTitle('About us: investigation and repair'),
    description:
      'DD Contracting investigates, repairs and strengthens structures across Europe. Read how we work, who we work for and what you can expect from us.',
  }),
  hero: {
    eyebrow: 'About us',
    title: 'One contractor',
    titleMuted: 'for the whole repair.',
    lead: 'We investigate structures, repair and strengthen them, and check the result. For building owners, main contractors, industry and the public sector.',
    image: photos.workConcreteStructures,
    placeholder: workConcreteStructuresPlaceholder,
    alt: 'Underside of a concrete viaduct with its beams and a row of columns',
    position: '50% 50%',
    positionWide: '50% 30%',
    primary: { label: primaryCta.label, href: formAnchor },
    secondary: { label: 'See how we work', href: '#approach' },
  },
  story: {
    eyebrow: 'Who we are',
    title: 'Damage rarely starts',
    titleMuted: 'where you see it.',
    lead: 'Concrete breaks off because the steel inside it rusts. A floor comes loose because the concrete under it was damp. A stain on the ceiling can begin at the edge of the roof.',
    paragraphs: [
      'That is why we look further than the spot that needs repairing. DD Contracting investigates structures, repairs, strengthens and protects them, and checks the work when it is done. All in one company, so nothing gets lost between the people who measure and the people who repair.',
      `We are a specialist construction contractor with ${serviceCount} services in seven service areas, for projects across Europe.`,
    ],
    link: { label: `All ${serviceCount} services`, href: routes.services },
    image: photos.areaConcreteRepair,
    alt: 'Worker in a white hard hat smoothing repair mortar on a concrete wall with a trowel',
  },
  audiences: {
    label: intro.audienceLabel,
    items: intro.audiences.map(({ title }, i) => ({ title, text: audienceTexts[i] })),
  },
  approach: {
    eyebrow: approach.eyebrow,
    title: 'What you can',
    titleMuted: 'expect from us.',
    lead: 'Four things we hold on to, whatever the project.',
    resultLabel: 'What it means for you',
    principles: principles.map((p, i): Principle => ({ title: approach.principles[i].title, ...p })),
  },
  roles: {
    eyebrow: process.eyebrow,
    title: 'Who does what,',
    titleMuted: 'in four steps.',
    lead: 'Work runs more smoothly when both sides know what the other needs.',
    link: { label: primaryCta.label, href: formAnchor },
    weLabel: 'What we do',
    youLabel: 'What we need from you',
    steps: roles.map((r, i) => ({ title: process.steps[i].title, ...r })),
  },
};
