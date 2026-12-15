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
    titleMuted: 'as the base for what follows.',
    hero: {
      image: photos.areaGroundwork,
      placeholder: areaGroundworkPlaceholder,
      alt: 'Excavator digging a foundation trench',
      position: '60% 50%',
      positionWide: '50% 60%',
      brightTop: true,
    },
    signs: {
      lead: 'These are the situations that usually call for groundwork.',
      items: [
        {
          title: 'A new foundation',
          text: 'Excavation for foundations, floor slabs or machine bases.',
        },
        {
          title: 'Pipes, cables or drainage',
          text: 'Trenches that have to be dug, and backfilled afterwards.',
        },
        {
          title: 'A basement wall to reach',
          text: 'A wall that has to be exposed from the outside, to be repaired or waterproofed.',
        },
        {
          title: 'Soft or uneven ground',
          text: 'Ground that settles or stays wet, and needs a better base under paving.',
        },
      ],
    },
    background: {
      eyebrow: 'What matters',
      title: 'Below ground,',
      titleMuted: 'preparation counts.',
      lead: 'What lies in the ground, how firm it is and where the water goes decide how an excavation is carried out.',
      items: [
        {
          title: 'What is in the ground',
          text: 'Cables, pipes and old foundations are located before the digging starts.',
        },
        {
          title: 'Stable sides',
          text: 'The sides of a pit or trench are sloped or supported, depending on the depth, the soil and the space available.',
        },
        {
          title: 'Compacted in layers',
          text: 'Backfill is placed and compacted in layers, to limit settling later on.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The method follows from the soil, the depth and the space around the excavation.',
      items: [
        'Checking the ground, the groundwater, and the cables and pipes on the site.',
        'Marking out the excavation, and arranging access, safety and a place for the soil.',
        'Excavating to the required depth, with sloped or supported sides.',
        'Levelling and compacting the base for the foundation, pipe or paving.',
        'Backfilling and compacting in layers, and finishing the surface.',
      ],
    },
    faq: [
      {
        question: 'Is excavation possible close to an existing building?',
        answer:
          'Often it is, with extra care. Digging next to a foundation can reduce its support, so the depth, the distance and any temporary support are determined beforehand.',
      },
      {
        question: 'What happens to the excavated soil?',
        answer:
          'Where it is suitable, it is used again for backfilling. The rest is removed. Which soil can be reused follows from its quality.',
      },
    ],
    related: [
      { service: 'waterproofing', text: 'Waterproofing a basement wall while it is exposed.' },
      { service: 'concrete-repair', text: 'Repairing foundations and basement walls once they can be reached.' },
      { service: 'demolition', text: 'Removing old structures before the excavation.' },
      { service: 'concrete-investigation', text: 'Checking the condition of an exposed foundation.' },
    ],
  },

  'road-surface-repair': {
    titleMuted: 'for asphalt and concrete.',
    hero: {
      image: photos.signSpallingConcrete,
      placeholder: signSpallingConcretePlaceholder,
      alt: 'Holes in a worn concrete surface, with loose material around the edges',
      position: '60% 50%',
      positionWide: '50% 60%',
    },
    signs: {
      lead: 'These are the signs that usually lead to a surface repair.',
      items: [
        {
          title: 'Potholes',
          text: 'Holes in asphalt or concrete that grow with frost and traffic.',
        },
        {
          title: 'Cracks',
          text: 'Cracks in the surface that let water into the layers below.',
        },
        {
          title: 'Dips and ruts',
          text: 'Low spots where water collects, or where the ground below has settled.',
        },
        {
          title: 'Broken slab edges',
          text: 'Concrete slabs with edges that break off, or joints that have opened up.',
        },
      ],
    },
    background: {
      eyebrow: 'The cause',
      title: 'It shows at the surface,',
      titleMuted: 'but often starts below.',
      lead: 'Water and traffic do the damage, and a weak base speeds it up. That is why a repair starts with a look below the surface.',
      items: [
        {
          title: 'Water gets in',
          text: 'Water enters through cracks, weakens the base and, when it freezes, pushes the surface apart.',
        },
        {
          title: 'Traffic does the rest',
          text: 'Heavy and turning vehicles break the weakened surface further open, especially at edges and joints.',
        },
        {
          title: 'Repair to the right depth',
          text: 'When only the surface is damaged, a surface repair is enough. When the base has failed, it is renewed first.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The depth and the material follow from the damage and the traffic.',
      items: [
        'Assessing the damage, the base and the traffic the surface has to carry.',
        'Cutting out the damaged area with straight edges, down to sound material.',
        'Repairing and compacting the base where needed.',
        'Filling the area with asphalt or concrete, level with the surface around it.',
        'Sealing the edges and joints, to keep water out.',
      ],
    },
    faq: [
      {
        question: 'Is a local repair enough?',
        answer:
          'It is when the damage is limited and the rest of the surface is sound. When cracks and dips appear everywhere, the base is often the problem, and a larger repair is the better option.',
      },
      {
        question: 'When can the surface be used again?',
        answer:
          'That depends on the material: asphalt has to cool, and concrete needs time to harden. What this means for access to the site is agreed beforehand.',
      },
    ],
    related: [
      { service: 'joint-sealing', text: 'Sealing the joints between concrete slabs.' },
      { service: 'concrete-repair', text: 'Repairing concrete ramps, decks and loading areas.' },
      { service: 'concrete-drilling-sawing', text: 'Cutting out damaged sections with straight edges.' },
      { service: 'coatings', text: 'Protecting concrete surfaces against water and de-icing salts.' },
    ],
  },
};
