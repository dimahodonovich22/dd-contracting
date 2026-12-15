/**
 * Service pages of the area "Floors & coatings": PU and epoxy resin floors, coatings and surface blasting.
 *
 * Header photos, until DD Contracting supplies photos of its own work for these services: the stock photo
 * of a glossy car park floor (resin floors), the client's photo of a grey coating being spread across a
 * garage floor (coatings, also the photo of this area's card) and the client's worn car park floor, the
 * "before" state in the header of the services page (surface blasting). The "typical signs" cards are text only.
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
    meta: {
      title: 'Epoxy and PU resin floors for industry',
      description:
        'Dusty, worn or stained concrete floor? We lay seamless epoxy and PU floors for production, storage and car parks, on a properly prepared base.',
    },
    titleMuted: 'for industry and car parks.',
    lead: 'We lay seamless floors that are easy to clean and made for the traffic they get, from pallet trucks to parked cars.',
    cta: 'Discuss your floor',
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
      kind: 'signs',
      lead: 'Floors wear out slowly, so the signs are easy to get used to.',
      items: [
        {
          title: 'Dust that keeps coming back',
          text: 'Bare concrete that wears, gives off dust and never looks clean.',
        },
        {
          title: 'A floor that lets go',
          text: 'An old coating that is worn through, peeling or cracked.',
        },
        {
          title: 'Stains that stay',
          text: 'Oil, chemicals or cleaning agents that soak into the concrete.',
        },
        {
          title: 'Too slippery, or unclear',
          text: 'A floor that needs more grip, or lines for routes and parking bays.',
        },
      ],
    },
    background: {
      eyebrow: 'The system',
      title: 'Epoxy or PU?',
      titleMuted: 'Your use decides.',
      lead: 'Tell us what drives, drips and stands on the floor. That tells us which system fits.',
      items: [
        {
          title: 'Epoxy: hard',
          text: 'Resists wear and many chemicals. A good match for production and storage with heavy traffic.',
        },
        {
          title: 'PU: more flexible',
          text: 'Copes better with temperature changes and small movements in the concrete, for example on a car park deck.',
        },
        {
          title: 'The base makes or breaks it',
          text: 'A resin floor lasts as long as it sticks. We deal with moisture, weak layers and cracks before the first coat goes down.',
        },
      ],
    },
    steps: {
      lead: 'Most of the quality is decided before the colour goes on.',
      items: [
        'We check the existing floor: its strength, its moisture and any old coating.',
        'We prepare the surface, usually by blasting or grinding, and repair cracks and damaged areas.',
        'We apply a primer and then the epoxy or PU layers of the chosen system.',
        'We finish the surface with a sealing coat, extra grip where you need it, and line markings.',
      ],
    },
    audiences: {
      owners: 'A car park or storage floor that is easier to clean, with clear routes and bays.',
      contractors: 'The preparation and the floor come from one contractor, so nothing gets lost in between.',
      industry: 'We can divide the floor into zones, so that part of your hall or car park stays in use.',
    },
    faq: [
      {
        question: 'Can the new floor go over my old coating?',
        answer:
          'Sometimes, if the old layer is sound and sticks well. Often it has to come off, because a new floor cannot hold better than the layer under it. We check that before we advise you.',
      },
      {
        question: 'Can you make the floor less slippery?',
        answer:
          'Yes. We work grit into the top layer, for example on ramps or in wet areas. More grip also means a little more cleaning, so we look for the right balance with you.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Repair the concrete before the new floor goes on.' },
      { service: 'injection-work', text: 'Close cracks in the slab first.' },
      { service: 'joint-sealing', text: 'Seal the joints that let the floor move.' },
      { service: 'quality-control', text: 'Have the thickness and adhesion of the floor checked.' },
    ],
  },

  coatings: {
    meta: {
      title: 'Protective coatings for concrete and steel',
      description:
        'We coat concrete, steel and masonry against water, de-icing salts, chemicals and rust. The preparation comes first, so that the coating stays on.',
    },
    titleMuted: 'for concrete, steel and masonry.',
    lead: 'We protect surfaces against water, salts, chemicals and rust, with a coating that matches what they have to withstand.',
    cta: 'Discuss your coating',
    hero: {
      image: photos.areaFloorsCoatings,
      placeholder: areaFloorsCoatingsPlaceholder,
      alt: 'Worker in a respirator spreading a grey resin coating across a garage floor with a squeegee',
      position: '25% 50%',
      positionWide: '50% 60%',
    },
    signs: {
      kind: 'signs',
      lead: 'Coating a sound surface in time is simpler than repairing a damaged one later.',
      items: [
        {
          title: 'Water and road salt',
          text: 'Car park decks and ramps where cars bring in rain, snow and de-icing salt.',
        },
        {
          title: 'Oil and chemicals',
          text: 'Floors and walls in production areas that are exposed to spills or cleaning agents.',
        },
        {
          title: 'Rust on steel',
          text: 'Steel where the old protection has worn off and the first rust shows.',
        },
        {
          title: 'A coating past its best',
          text: 'Paint or coating that has faded, cracked or started to peel.',
        },
      ],
    },
    background: {
      eyebrow: 'What a coating does',
      title: 'A thin layer',
      titleMuted: 'that keeps trouble out.',
      lead: 'What attacks concrete is different from what attacks steel, so each gets its own protection.',
      items: [
        {
          title: 'On concrete',
          text: 'Keeps out water and salt, and slows down the corrosion of the steel inside.',
        },
        {
          title: 'On steel',
          text: 'Keeps moisture and air away from the metal, so that rust cannot start.',
        },
        {
          title: 'It has to stick',
          text: 'Most of our time goes into what you will not see: cleaning and preparing the surface, so that the coating stays on.',
        },
      ],
    },
    steps: {
      lead: 'Clean, repair, coat and check.',
      items: [
        'We look at the surface and what it is exposed to, and choose the coating system.',
        'We clean and blast the surface, and repair what is damaged.',
        'We apply the primer and the next coats in the specified thickness.',
        'We check the finished coating before we hand it over.',
      ],
    },
    audiences: {
      owners: 'You protect concrete and steel before repairs become necessary, and the surface looks cared for again.',
      contractors: 'We can coat what others have built or repaired, once the surface has been prepared.',
      industry: 'We choose the coating for your spills, cleaning agents and traffic, and plan the drying time with you.',
    },
    faq: [
      {
        question: 'Does a coating stop concrete from deteriorating?',
        answer:
          'It slows it down, because water and salt stay out. Damage that is already there does not go away under a coating, so we repair that first.',
      },
      {
        question: 'Why does the preparation matter so much?',
        answer:
          'Because a coating that does not stick comes off, and then it protects nothing. We remove dirt, old layers and weak concrete first.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Repair damaged concrete before it is coated.' },
      { service: 'steel-structures', text: 'New or existing steel that needs protection.' },
      { service: 'waterproofing', text: 'For places where a coating alone does not keep the water out.' },
      { service: 'quality-control', text: 'Have the layer thickness and adhesion measured.' },
    ],
  },

  'surface-blasting': {
    meta: {
      title: 'Surface blasting: sand, shot and water',
      description:
        'We blast concrete, steel and masonry clean with sand, grit, shot or water, so that a new floor, coating or repair bonds to a sound surface.',
    },
    titleMuted: 'for a clean, sound base.',
    lead: 'We take off old layers, rust and weak concrete, so that the next floor, coating or repair has something solid to hold on to.',
    cta: 'Discuss your blasting work',
    hero: {
      image: photos.heroCarParkFloorBefore,
      placeholder: heroCarParkFloorBeforePlaceholder,
      alt: 'Worn concrete floor of an underground car park with faded markings, before preparation',
      position: '60% 50%',
      positionWide: '50% 60%',
    },
    signs: {
      kind: 'situations',
      lead: 'Blasting is rarely the goal. It makes the next step possible.',
      items: [
        {
          title: 'A new floor or coating',
          text: 'The surface has to be clean and slightly rough, or the new layer will not hold.',
        },
        {
          title: 'Old paint or coating',
          text: 'Layers that have to come off, down to the bare material.',
        },
        {
          title: 'Rusty steel',
          text: 'Rust and mill scale that have to go before the steel is protected again.',
        },
        {
          title: 'Dirty or weak concrete',
          text: 'Oil, dirt, or a soft top layer that crumbles when you scratch it.',
        },
      ],
    },
    background: {
      eyebrow: 'The methods',
      title: 'Sand, water or shot:',
      titleMuted: 'each has its place.',
      lead: 'We choose for the material, the layer that has to come off and how much dust the place can take.',
      items: [
        {
          title: 'Sand and grit',
          text: 'For walls, steel and shapes that are hard to reach. Cleans and roughens in one go.',
        },
        {
          title: 'High-pressure water',
          text: 'Takes off dirt, old layers and weak concrete without dust. Suits places where dust is a problem.',
        },
        {
          title: 'Steel shot',
          text: 'For large concrete floors. The machine collects the shot and most of the dust as it goes.',
        },
      ],
    },
    steps: {
      lead: 'We protect what has to stay clean before we start.',
      items: [
        'We look at the surface and test what it takes to clean it. Then we choose the method.',
        'We close off the area and cover what has to stay clean.',
        'We blast the surface until it is as clean and rough as the next layer needs.',
        'We remove the abrasive and the dust, and check the surface.',
      ],
    },
    audiences: {
      owners: 'You see the real condition of the concrete or steel before you decide on the next step.',
      contractors: 'We hand over a surface that is ready for your coating, floor or repair.',
      industry: 'Where dust is not allowed, we look at water or a closed shot blasting machine.',
    },
    faq: [
      {
        question: 'Which method is right for my surface?',
        answer:
          'Large floors usually call for shot, dusty surroundings for water, and walls or steel for sand or grit. We advise you once we know the surface and the place.',
      },
      {
        question: 'Can you do only the blasting?',
        answer:
          'Surface blasting is a service of its own, so yes. If you want us to apply the next layer as well, we can plan both together.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Repair the damage that blasting brings to light.' },
      { service: 'steel-structures', text: 'Steel that has to be cleaned before it is protected.' },
      { service: 'facade-renovation', text: 'Clean a facade as part of its renovation.' },
      { service: 'quality-control', text: 'Have the surface checked before the next layer goes on.' },
    ],
  },
};
