/**
 * Service pages of the area "Roofs, facades & waterproofing": waterproofing, roofing, facade renovation
 * and joint sealing.
 *
 * Header photos, until DD Contracting supplies photos of its own work for these services: the client's
 * photo of roofers on a flat roof (roofing, also this area's card), the stock photo of scaffolding on a
 * historic facade (facade renovation), the client's stained concrete columns under a deck, the "before"
 * state of the homepage header (waterproofing), and the client's coated car park floor, the "after" state
 * in the header of the services page (joint sealing). The "typical signs" cards are text only.
 */
import {
  photos,
  heroColumnsBeforePlaceholder,
  areaWaterproofingPlaceholder,
  workFacadePlaceholder,
  heroCarParkFloorAfterPlaceholder,
} from '../photos';
import type { ServicePageData } from './types';

export const roofsFacadesWaterproofingPages: Record<string, ServicePageData> = {
  waterproofing: {
    titleMuted: 'for dry basements and structures.',
    hero: {
      image: photos.heroColumnsBefore,
      placeholder: heroColumnsBeforePlaceholder,
      alt: 'Concrete columns and beams beneath a raised deck, stained and patched where water has run down them',
      position: '62% 50%',
      positionWide: '72% 50%',
    },
    signs: {
      lead: 'These are the signs that usually lead to waterproofing work.',
      items: [
        {
          title: 'Damp basement walls',
          text: 'Wet patches, peeling paint or a musty smell below ground level.',
        },
        {
          title: 'Water seeping in',
          text: 'Water coming through walls, floors or the joint between them after rain.',
        },
        {
          title: 'Salt deposits',
          text: 'White, crystalline deposits on walls that keep coming back.',
        },
        {
          title: 'Rising damp',
          text: 'A damp band at the bottom of walls, drawn up from the ground.',
        },
      ],
    },
    background: {
      eyebrow: 'Where water comes from',
      title: 'Keep the water out,',
      titleMuted: 'on the right side.',
      lead: 'Water reaches a structure in different ways, and each calls for its own solution.',
      items: [
        {
          title: 'Groundwater and wet soil',
          text: 'Groundwater and wet soil press against basement walls and floors. A waterproofing layer or system keeps the water out of the structure.',
        },
        {
          title: 'Rising damp',
          text: 'Water drawn up through porous masonry is stopped with a barrier in the wall, for example an injected damp-proof course.',
        },
        {
          title: 'Outside or inside',
          text: 'Where the outside of a wall can be reached, it is sealed there. Where it cannot, the waterproofing goes on the inside, against the water pressure.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The system follows from where the water comes from and how the structure is built.',
      items: [
        'Finding where the water gets in and why: cracks, joints, porous walls or rising damp.',
        'Preparing the surface: removing loose material and salts, and repairing cracks and defects.',
        'Applying the waterproofing system, such as a membrane, a cementitious coating or an injected barrier.',
        'Sealing the details, such as joints, pipe penetrations and corners, and checking the result.',
      ],
    },
    faq: [
      {
        question: 'Can a basement be waterproofed from the inside?',
        answer:
          'Often it can, when the outside of the walls cannot be reached. The waterproofing is then applied on the inside and has to resist the water pressure from behind. Which side is possible and suitable follows from the assessment.',
      },
      {
        question: 'What happens to the cracks that let the water in?',
        answer:
          'Leaking cracks and joints are usually sealed by injection, before or as part of the waterproofing, so the water has no way around it.',
      },
    ],
    related: [
      { service: 'injection-work', text: 'Sealing leaking cracks and joints with resin.' },
      { service: 'concrete-repair', text: 'Repairing concrete that water has damaged.' },
      { service: 'concrete-investigation', text: 'Finding out how and where water gets into the structure.' },
      { service: 'coatings', text: 'Protecting exposed concrete against water and salts.' },
    ],
  },

  roofing: {
    titleMuted: 'for flat roofs and roof terraces.',
    hero: {
      image: photos.areaWaterproofing,
      placeholder: areaWaterproofingPlaceholder,
      alt: 'Roofers in hard hats laying and torching bituminous membrane across a large flat roof',
      position: '85% 50%',
      positionWide: '50% 60%',
    },
    signs: {
      lead: 'These are the signs that usually lead to roof work.',
      items: [
        {
          title: 'Leaks after rain',
          text: 'Water stains on ceilings, or drips inside after a downpour.',
        },
        {
          title: 'Blisters and cracks',
          text: 'A roof covering that blisters, cracks or has come loose at the seams.',
        },
        {
          title: 'Standing water',
          text: 'Puddles that remain on a flat roof long after the rain has stopped.',
        },
        {
          title: 'Weak edges and details',
          text: 'Roof edges, upstands and the details around rooflights or pipes that let water through.',
        },
      ],
    },
    background: {
      eyebrow: 'The roof covering',
      title: 'A flat roof',
      titleMuted: 'is a system.',
      lead: 'Whether a flat roof stays watertight depends on the covering, the layers under it and the details where it ends.',
      items: [
        {
          title: 'The covering',
          text: 'Bituminous and synthetic membranes are the usual coverings of flat roofs and terraces. The choice follows from the roof, its use and what is already there.',
        },
        {
          title: 'The build-up underneath',
          text: 'Insulation, a vapour control layer and enough fall towards the drains all affect how long the covering lasts.',
        },
        {
          title: 'The details',
          text: 'Leaks often start at edges, upstands, drains and penetrations. That is where the work needs the most care.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The method follows from the condition of the existing roof.',
      items: [
        'Inspecting the roof: the covering, the build-up underneath, the drains and the details.',
        'Removing the damaged layers, or preparing the existing covering for a new one.',
        'Laying the new covering, with insulation and a vapour control layer where they are needed.',
        'Finishing the edges, upstands, drains and penetrations, and checking that the roof is watertight.',
      ],
    },
    faq: [
      {
        question: 'Does the whole roof have to be renewed?',
        answer:
          'Not always. A local repair can be enough when the covering is sound and the damage is limited. When the covering has reached the end of its life, or water has got into the build-up, renewal is the lasting option. The inspection shows which applies.',
      },
      {
        question: 'Can roof terraces be waterproofed too?',
        answer:
          'Yes. A roof terrace needs a watertight layer under its finish, such as tiles or paving, with the details at thresholds and edges sealed with care.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Repairing a concrete roof slab before it is covered.' },
      { service: 'coatings', text: 'Protective coatings for terraces and roof details.' },
      { service: 'concrete-investigation', text: 'Checking the condition of a roof slab or deck.' },
      { service: 'quality-control', text: 'A documented check of the completed roof.' },
    ],
  },

  'facade-renovation': {
    titleMuted: 'for brick, stone and concrete.',
    hero: {
      image: photos.workFacade,
      placeholder: workFacadePlaceholder,
      alt: 'Worker on scaffolding against a historic stone facade',
      position: '50% 50%',
      positionWide: '50% 40%',
    },
    signs: {
      lead: 'These are the signs that usually lead to a facade renovation.',
      items: [
        {
          title: 'Dirt and discolouration',
          text: 'Facades darkened by pollution, algae or water running down them.',
        },
        {
          title: 'Eroded joints',
          text: 'Mortar joints that have worn away or cracked, and let water into the wall.',
        },
        {
          title: 'Cracks and spalling',
          text: 'Cracked bricks, loose stone or spalling concrete on the facade.',
        },
        {
          title: 'Damp inside',
          text: 'Damp patches on the inside of outer walls after rain.',
        },
      ],
    },
    background: {
      eyebrow: 'The approach',
      title: 'Clean and repair,',
      titleMuted: 'and keep the character.',
      lead: 'A facade protects the building and gives it its face. A renovation improves the first without losing the second.',
      items: [
        {
          title: 'Cleaning to suit the material',
          text: 'The cleaning method is matched to the material, so the surface is cleaned without being damaged.',
        },
        {
          title: 'Repair and repointing',
          text: 'Damaged bricks, stone or concrete are repaired, and eroded joints are raked out and repointed.',
        },
        {
          title: 'Insulation where required',
          text: 'Where the facade is insulated, the system is chosen for the wall and the building, with the moisture balance of the wall in mind.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The methods follow from the material and the condition of the facade.',
      items: [
        'Assessing the facade: the material, the joints, the damage and where water gets in.',
        'Cleaning the facade with a method suited to the material.',
        'Repairing damaged elements and repointing eroded joints.',
        'Where required, insulating and finishing the facade, and protecting it against water.',
      ],
    },
    faq: [
      {
        question: 'Can a facade be cleaned without damaging it?',
        answer:
          'Yes, when the method suits the material. Soft brick and natural stone need a gentler method than concrete. The method is chosen, and tried on a small area where needed, before the whole facade is cleaned.',
      },
      {
        question: 'Why does repointing matter?',
        answer:
          'Eroded joints let water into the wall. New joints, in a mortar suited to the bricks or stone, keep the wall dry and protect the masonry.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Repairing concrete elements of the facade, such as balconies and lintels.' },
      { service: 'blasting', text: 'Cleaning facades by blasting, where the material allows it.' },
      { service: 'coatings', text: 'Protective coatings and impregnations for facades.' },
      { service: 'concrete-investigation', text: 'Investigating the condition of a concrete facade.' },
    ],
  },

  'joint-sealing': {
    titleMuted: 'for movement and construction joints.',
    hero: {
      image: photos.heroCarParkFloorAfter,
      placeholder: heroCarParkFloorAfterPlaceholder,
      alt: 'Car park floor with a seamless grey coating and white bay markings',
      position: '85% 50%',
      positionWide: '60% 50%',
    },
    signs: {
      lead: 'These are the signs that usually lead to joint sealing.',
      items: [
        {
          title: 'Cracked or loose sealant',
          text: 'Old sealant that has hardened, cracked or come away from the sides of the joint.',
        },
        {
          title: 'Water through joints',
          text: 'Water getting in through joints in facades, decks or basement walls.',
        },
        {
          title: 'Damaged expansion joints',
          text: 'Joints in floors or decks with broken edges, or filled with dirt.',
        },
        {
          title: 'Open joints in floors',
          text: 'Joints in production or storage floors where wheels catch and edges break off.',
        },
      ],
    },
    background: {
      eyebrow: 'Elastic or rigid',
      title: 'The joint',
      titleMuted: 'decides the sealant.',
      lead: 'A joint either has to allow movement or has to be closed solid. The sealant follows from that.',
      items: [
        {
          title: 'Elastic seals',
          text: 'Expansion and movement joints move with temperature and load. An elastic sealant, such as silicone or polyurethane, follows that movement and stays watertight.',
        },
        {
          title: 'Rigid seals',
          text: 'Joints that no longer have to move, for example in floors with heavy traffic, can be filled with a rigid material such as epoxy, which supports the edges.',
        },
        {
          title: 'Preparation and depth',
          text: 'A joint seal only lasts when it bonds to clean, sound edges and has the right depth, set with a backing rod.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The sealant and the joint profile follow from the movement and the load.',
      items: [
        'Assessing the joints: their width, movement and load, and the condition of the edges.',
        'Removing the old sealant, cleaning the joint and repairing broken edges.',
        'Placing a backing rod for the right depth, and priming the edges where the system requires it.',
        'Applying the sealant, tooling it to the right shape and checking the result.',
      ],
    },
    faq: [
      {
        question: 'Why does a joint seal fail?',
        answer:
          'Usually because the sealant does not suit the movement, has aged, or did not bond to the edges. A new seal that repeats the same mistake fails again, so the cause is checked first.',
      },
      {
        question: 'Can expansion joints in car park decks be sealed?',
        answer:
          'Yes. Joints in decks and floors carry traffic as well as movement, so the joint system is chosen for both, and broken edges are repaired first.',
      },
    ],
    related: [
      { service: 'resin-floors', text: 'Floors whose joints are sealed as part of the work.' },
      { service: 'concrete-repair', text: 'Repairing broken joint edges.' },
      { service: 'injection-work', text: 'Sealing leaking cracks that are not designed joints.' },
      { service: 'quality-control', text: 'A documented check of the completed joints.' },
    ],
  },
};
