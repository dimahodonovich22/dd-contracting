/**
 * Service pages of the area "Floors & coatings": PU and epoxy resin floors, coatings and blasting.
 *
 * Header photos, until DD Contracting supplies photos of its own work for these services: the stock photo
 * of a glossy car park floor (resin floors), the client's photo of a grey coating being spread across a
 * garage floor (coatings, also the photo of this area's card) and the client's worn car park floor, the
 * "before" state in the header of the services page (blasting). The "typical signs" cards are text only.
 */
import {
  photos,
  workCarParkFloorPlaceholder,
  areaFloorsCoatingsPlaceholder,
  heroCarParkFloorBeforePlaceholder,
} from '../photos';
import type { ServicePageData } from './types';

export const floorsCoatingsPages: Record<string, ServicePageData> = {
  'resin-floors': {
    titleMuted: 'for production, storage and parking.',
    hero: {
      image: photos.workCarParkFloor,
      placeholder: workCarParkFloorPlaceholder,
      alt: 'Glossy, seamless floor in an underground car park, with marked parking bays',
      // On tablets this crop keeps the ceiling lights and the car headlights out from behind the
      // breadcrumb (measured: ≥ 9:1 there, lead ≥ 5.8:1). Phones show the full height anyway.
      position: '50% 25%',
      positionWide: '50% 75%',
    },
    signs: {
      lead: 'These are the situations that usually lead to a new resin floor.',
      items: [
        {
          title: 'Worn, dusty concrete',
          text: 'A bare concrete floor that wears, gives off dust and is hard to keep clean.',
        },
        {
          title: 'A damaged old floor',
          text: 'An existing floor coating that is worn through, peeling or cracked.',
        },
        {
          title: 'Spills and chemicals',
          text: 'Oils, chemicals or cleaning agents that soak into a bare concrete floor.',
        },
        {
          title: 'Grip and markings',
          text: 'A floor that needs more grip, or markings for routes and parking bays.',
        },
      ],
    },
    background: {
      eyebrow: 'The system',
      title: 'PU or epoxy,',
      titleMuted: 'chosen for the use.',
      lead: 'A resin floor is a system of layers on a prepared substrate. Which resin is used follows from how the floor will be used.',
      items: [
        {
          title: 'Epoxy',
          text: 'Epoxy floors are hard and resist wear and many chemicals. They suit production and storage areas with heavy traffic.',
        },
        {
          title: 'Polyurethane',
          text: 'Polyurethane floors are more flexible and cope better with temperature changes and small movements in the substrate, as on car park decks.',
        },
        {
          title: 'The substrate decides',
          text: 'A resin floor is only as good as the concrete under it. Moisture, weak top layers and cracks are dealt with before the floor is applied.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The system and its thickness follow from the use of the floor.',
      items: [
        'Assessing the substrate: its strength, its moisture and any existing coatings.',
        'Preparing the substrate, usually by blasting or grinding, and repairing cracks and damaged areas.',
        'Applying a primer, followed by the PU or epoxy layers of the chosen system.',
        'Finishing the surface: a sealing coat, anti-slip grit where needed, and line markings.',
      ],
    },
    faq: [
      {
        question: 'Can a resin floor be laid over an existing coating?',
        answer:
          'Sometimes, if the old layer is sound and well bonded. Often it has to be removed, because a new floor is only as reliable as the layer underneath it. The assessment of the substrate decides.',
      },
      {
        question: 'Can the floor be made less slippery?',
        answer:
          'Yes. Grit can be worked into the top layer to give more grip, for example on ramps or in wet areas, balanced against how easy the floor has to be to clean.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Repairing the concrete before the floor is applied.' },
      { service: 'injection-work', text: 'Sealing cracks in the slab before the floor goes down.' },
      { service: 'joint-sealing', text: 'Sealing the movement joints in the floor.' },
      { service: 'quality-control', text: 'A documented check of the completed floor.' },
    ],
  },

  coatings: {
    titleMuted: 'for concrete, steel and masonry.',
    hero: {
      image: photos.areaFloorsCoatings,
      placeholder: areaFloorsCoatingsPlaceholder,
      alt: 'Worker in a respirator spreading a grey resin coating across a garage floor with a squeegee',
      position: '25% 50%',
      positionWide: '50% 60%',
    },
    signs: {
      lead: 'These are the situations that usually call for a protective coating.',
      items: [
        {
          title: 'Water and de-icing salts',
          text: 'Concrete exposed to rain, splash water or de-icing salts, such as car park decks and ramps.',
        },
        {
          title: 'Chemical exposure',
          text: 'Surfaces in contact with oils, acids or cleaning agents in production areas.',
        },
        {
          title: 'Rust on steel',
          text: 'Steel structures where the existing protection has worn off and rust appears.',
        },
        {
          title: 'Worn protection',
          text: 'An old coating that has faded, cracked or come loose.',
        },
      ],
    },
    background: {
      eyebrow: 'What a coating does',
      title: 'A protective layer,',
      titleMuted: 'matched to the exposure.',
      lead: 'A coating protects the material underneath against what attacks it: water, salts, chemicals or wear.',
      items: [
        {
          title: 'On concrete',
          text: 'A coating or impregnation keeps out water and chlorides, and slows down the processes that make the reinforcement corrode.',
        },
        {
          title: 'On steel',
          text: 'A coating system separates the metal from moisture and oxygen, so that it does not rust.',
        },
        {
          title: 'Adhesion first',
          text: 'A coating only protects as long as it stays on. Cleaning and preparing the substrate is what makes it adhere.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The coating system follows from the material and its exposure.',
      items: [
        'Assessing the substrate and its exposure, and choosing the coating system.',
        'Preparing the surface: cleaning, blasting and repairing defects.',
        'Applying the primer and the following coats in the specified thickness.',
        'Checking the finished coating.',
      ],
    },
    faq: [
      {
        question: 'Does a coating stop concrete from deteriorating?',
        answer:
          'It slows deterioration down by keeping out water and salts. Damage that has already started, such as corroding reinforcement, is repaired before the coating is applied.',
      },
      {
        question: 'Why does the surface preparation matter so much?',
        answer:
          'A coating that does not bond comes loose, and then it no longer protects. That is why dirt, old layers and weak concrete are removed first, so the coating bonds to sound material.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Repairing damaged concrete before it is coated.' },
      { service: 'steel-structures', text: 'Steel structures that need lasting protection.' },
      { service: 'waterproofing', text: 'Keeping water out where a coating alone is not enough.' },
      { service: 'quality-control', text: 'A documented check of the completed coating.' },
    ],
  },

  blasting: {
    titleMuted: 'for a clean, sound substrate.',
    hero: {
      image: photos.heroCarParkFloorBefore,
      placeholder: heroCarParkFloorBeforePlaceholder,
      alt: 'Worn concrete floor of an underground car park with faded markings, before preparation',
      position: '60% 50%',
      positionWide: '50% 60%',
    },
    signs: {
      lead: 'These are the situations that usually call for blasting.',
      items: [
        {
          title: 'Before a floor or coating',
          text: 'The surface has to be rough and clean, so that the new layer bonds.',
        },
        {
          title: 'Old coatings and paint',
          text: 'Layers that have to come off, down to the bare material.',
        },
        {
          title: 'Rust and mill scale',
          text: 'Steel that has to be cleaned before it is protected again.',
        },
        {
          title: 'Dirt and weak top layers',
          text: 'Concrete with laitance, oil or other contamination at the surface.',
        },
      ],
    },
    background: {
      eyebrow: 'The methods',
      title: 'One goal,',
      titleMuted: 'several methods.',
      lead: 'Blasting removes what should not stay and leaves a surface that the next layer can grip.',
      items: [
        {
          title: 'Sand and grit',
          text: 'Abrasive blasting cleans and roughens concrete, masonry and steel. The abrasive is chosen for the material and the finish required.',
        },
        {
          title: 'Water',
          text: 'High-pressure water removes dirt, old layers and weak concrete without dust, which suits places where dust has to be avoided.',
        },
        {
          title: 'Shot',
          text: 'A shot blasting machine throws steel shot at the floor and collects it again, so large concrete floors are prepared with little dust.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The method follows from the material, the layer to be removed and the surroundings.',
      items: [
        'Assessing the surface and what has to be removed, and choosing the method and the abrasive.',
        'Protecting the surroundings: closing off the area and shielding what has to stay clean.',
        'Blasting the surface to the required cleanliness and roughness.',
        'Removing the abrasive and the dust, and checking the surface before the next layer is applied.',
      ],
    },
    faq: [
      {
        question: 'Which blasting method is used?',
        answer:
          'That depends on the material, what has to be removed and the surroundings. Shot blasting suits large floors, water suits places where dust has to be avoided, and sand or grit suits walls, steel and detailed surfaces.',
      },
      {
        question: 'Is blasting only done before a coating?',
        answer:
          'Mostly it prepares a surface for a new layer, such as a resin floor or a coating. It is also used on its own, to clean concrete or steel or to remove old layers.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Repairing the damaged concrete that blasting exposes.' },
      { service: 'steel-structures', text: 'Cleaning steel before it is protected again.' },
      { service: 'facade-renovation', text: 'Cleaning facades as part of a renovation.' },
      { service: 'quality-control', text: 'A documented check of the prepared surface.' },
    ],
  },
};
