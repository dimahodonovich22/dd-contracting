/**
 * Service pages of the area "Roads & groundwork": groundwork and excavation, and road surface repair.
 *
 * Header photos, until DD Contracting supplies photos of its own work: the stock excavator (also this
 * area's card) and the client's photo of holes in a concrete surface (also a "typical signs" card on the
 * concrete repair page; only 960 px wide, so soft on large screens). The "typical signs" cards are text only.
 */
import { photos, areaGroundworkPlaceholder, signSpallingConcretePlaceholder } from '../photos';
import type { ServicePageData } from './types';

export const roadsGroundworkPages: Record<string, ServicePageData> = {
  'groundwork-excavation': {
    meta: {
      title: 'Groundwork, excavation and backfilling',
      description:
        'We dig and backfill for foundations, pipes, drainage and basement walls. We locate what is in the ground first and keep the sides of the pit stable.',
    },
    titleMuted: 'as a solid base to build on.',
    lead: 'We dig, level and backfill for foundations, pipes and basement walls, and leave a base that is ready for what comes next.',
    cta: 'Discuss your groundwork',
    hero: {
      image: photos.areaGroundwork,
      placeholder: areaGroundworkPlaceholder,
      alt: 'Excavator digging a foundation trench',
      position: '60% 50%',
      positionWide: '50% 60%',
      brightTop: true,
    },
    signs: {
      kind: 'situations',
      lead: 'Groundwork is the part nobody sees later, and the part that everything rests on.',
      items: [
        {
          title: 'A new foundation',
          text: 'Digging for footings, a floor slab or the base of a machine.',
        },
        {
          title: 'Pipes, cables, drainage',
          text: 'Trenches that are dug, and filled in again properly.',
        },
        {
          title: 'A basement wall to reach',
          text: 'A wall that has to be exposed, so it can be repaired or waterproofed from the outside.',
        },
        {
          title: 'Ground that sinks',
          text: 'Soft or wet soil that needs a better base under paving.',
        },
      ],
    },
    background: {
      eyebrow: 'What matters',
      title: 'Know the ground',
      titleMuted: 'before you dig.',
      lead: 'Soil, groundwater and old pipes decide how we dig, and how much room we need for it.',
      items: [
        {
          title: 'What is down there?',
          text: 'We locate cables, pipes and old foundations before the bucket goes in.',
        },
        {
          title: 'Sides that hold',
          text: 'A pit needs sloping sides or supports. That depends on the depth, the soil and the space around it.',
        },
        {
          title: 'Filled in layers',
          text: 'Soil that is dumped in at once keeps sinking. We fill and compact layer by layer.',
        },
      ],
    },
    steps: {
      lead: 'From the first check to a firm, level surface.',
      items: [
        'We check the soil, the groundwater, and the cables and pipes on the site.',
        'We mark out the pit, and arrange access, safety and a place for the soil.',
        'We dig to the right depth, with sloping or supported sides.',
        'We level and compact the base for the foundation, pipe or paving.',
        'We backfill and compact in layers, and finish the surface.',
      ],
    },
    audiences: {
      owners: 'We can dig out a basement wall so it can be sealed, and close the ground again afterwards.',
      contractors: 'You get pits and trenches at the right depth, with a compacted base for your foundation or pipes.',
      industry: 'We agree routes and fencing with you, so that traffic on your site can go around the work.',
    },
    faq: [
      {
        question: 'Can you dig right next to my building?',
        answer:
          'Often, yes, but carefully. Digging beside a foundation can take away its support. We work out the depth, the distance and any supports before we start.',
      },
      {
        question: 'What happens to the soil?',
        answer:
          'If it is good enough, we use it again to backfill. The rest is taken away. Space to keep the soil on site helps, so let us know if you have it.',
      },
    ],
    related: [
      { service: 'waterproofing', text: 'Seal the basement wall while it is exposed.' },
      { service: 'concrete-repair', text: 'Repair foundations and walls while we can reach them.' },
      { service: 'demolition', text: 'Remove old structures before the digging starts.' },
      { service: 'grouting', text: 'Support the machine or column on its new foundation.' },
    ],
  },

  'road-surface-repair': {
    meta: {
      title: 'Asphalt and concrete road surface repair',
      description:
        'Potholes, cracks or dips in your yard, road or car park? We cut out the damage, repair the base where needed and make the surface level again.',
    },
    titleMuted: 'for asphalt and concrete.',
    lead: 'We repair potholes, cracks and dips in yards, roads and car parks, down to the layer where the damage started.',
    cta: 'Discuss your road surface',
    hero: {
      image: photos.signSpallingConcrete,
      placeholder: signSpallingConcretePlaceholder,
      alt: 'Holes in a worn concrete surface, with loose material around the edges',
      position: '60% 50%',
      positionWide: '50% 60%',
    },
    signs: {
      kind: 'signs',
      lead: 'Small damage grows quickly here: every wheel and every frost makes it bigger.',
      items: [
        {
          title: 'Potholes',
          text: 'Holes that vehicles swerve around, and people can trip over.',
        },
        {
          title: 'Cracks',
          text: 'Cracks that let rain into the layers below.',
        },
        {
          title: 'Dips and ruts',
          text: 'Low spots where puddles stay, or where the ground has sunk.',
        },
        {
          title: 'Broken slab edges',
          text: 'Concrete slabs that crumble at the edges, or joints that stand open.',
        },
      ],
    },
    background: {
      eyebrow: 'The cause',
      title: 'You see the hole,',
      titleMuted: 'we look at what is under it.',
      lead: 'A pothole filled with a bucket of asphalt is often back after the winter. The reason usually lies deeper.',
      items: [
        {
          title: 'Water gets in',
          text: 'It softens the base. When it freezes, it pushes the surface apart.',
        },
        {
          title: 'Wheels do the rest',
          text: 'Heavy and turning vehicles break the weak spot open, especially at edges and joints.',
        },
        {
          title: 'As deep as needed',
          text: 'Is only the top damaged? Then we repair the top. Has the base given way? Then we start there.',
        },
      ],
    },
    steps: {
      lead: 'We cut it out cleanly, instead of filling it up.',
      items: [
        'We look at the damage, the base and the traffic that drives over it.',
        'We cut out the damaged area with straight edges, down to sound material.',
        'We repair and compact the base where that is needed.',
        'We fill the area with asphalt or concrete, level with the surface around it.',
        'We seal the edges and joints, to keep water out.',
      ],
    },
    audiences: {
      owners: 'A safer yard or car park, without renewing the parts that are still good.',
      contractors: 'We repair the paving at the end of your project, or before the next phase starts.',
      industry: 'We repair loading areas and access roads in sections, so that vehicles can keep moving where possible.',
    },
    faq: [
      {
        question: 'Is a local repair enough?',
        answer:
          'Yes, if the rest of the surface is sound. If you see cracks and dips everywhere, the base is probably the problem, and a larger repair will serve you better.',
      },
      {
        question: 'When can we drive on it again?',
        answer:
          'Asphalt has to cool down, concrete needs longer to harden. We tell you what that means for your site before we start, so you can plan around it.',
      },
    ],
    related: [
      { service: 'joint-sealing', text: 'Seal the joints between concrete slabs.' },
      { service: 'concrete-repair', text: 'Repair ramps, decks and loading docks.' },
      { service: 'concrete-drilling-sawing', text: 'Saw a channel or trench through the paving.' },
      { service: 'coatings', text: 'Protect concrete against water and road salt.' },
    ],
  },
};
