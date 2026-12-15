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
    meta: {
      title: 'Basement and structural waterproofing',
      description:
        'Damp walls or water in the basement? We find out where the water gets in and keep it out, from the outside or from the inside.',
    },
    titleMuted: 'for dry basements and structures.',
    lead: 'We find out where the water gets in, and keep it out: from the outside where we can reach it, from the inside where we cannot.',
    cta: 'Discuss your water problem',
    hero: {
      image: photos.heroColumnsBefore,
      placeholder: heroColumnsBeforePlaceholder,
      alt: 'Concrete columns and beams beneath a raised deck, stained and patched where water has run down them',
      position: '62% 50%',
      positionWide: '72% 50%',
    },
    signs: {
      kind: 'signs',
      lead: 'Water often shows up somewhere else than where it gets in.',
      items: [
        {
          title: 'Damp basement walls',
          text: 'Wet patches, peeling paint or a musty smell below ground level.',
        },
        {
          title: 'Water after rain',
          text: 'Water coming through walls, the floor, or the joint between the two.',
        },
        {
          title: 'White deposits',
          text: 'Salt crystals on the wall that come back after you brush them off.',
        },
        {
          title: 'A damp band at the bottom',
          text: 'Walls that stay wet just above the floor. The water is rising from the ground.',
        },
      ],
    },
    background: {
      eyebrow: 'Where water comes from',
      title: 'First find the water,',
      titleMuted: 'then stop it.',
      lead: 'Painting over a damp wall does not help for long. What works depends on how the water gets there.',
      items: [
        {
          title: 'It pushes in from the side',
          text: 'Groundwater and wet soil press against the walls and floor. A waterproof layer has to withstand that pressure.',
        },
        {
          title: 'It climbs up from below',
          text: 'Porous masonry draws water up like a sponge. A barrier in the wall stops it, for example an injected damp-proof course.',
        },
        {
          title: 'It finds the weak spot',
          text: 'Cracks, joints and pipe openings. However good the layer is, these details decide whether it stays dry.',
        },
      ],
    },
    steps: {
      lead: 'The search for the leak is half the work.',
      items: [
        'We find out where the water gets in: cracks, joints, porous walls or damp rising from the ground.',
        'We remove loose material and salts, and repair cracks and other defects.',
        'We apply the system that fits: a membrane, a cement-based coating or an injected barrier.',
        'We seal joints, corners and pipe openings, and check the result.',
      ],
    },
    audiences: {
      owners: 'A basement you can use for storage or technical rooms again, without moving everything when it rains.',
      contractors: 'We waterproof basement walls and floors, including the joints and openings where leaks tend to start.',
      industry: 'We keep water out of pits, cellars and technical rooms, and plan the work around your installations.',
    },
    faq: [
      {
        question: 'Can you waterproof my basement from the inside?',
        answer:
          'Often, yes. That is a good option when the outside of the wall cannot be reached, for example because of a neighbouring building. The layer then has to hold back the water from behind, so we check first whether the wall is suitable.',
      },
      {
        question: 'What do you do with the cracks?',
        answer:
          'We seal leaking cracks and joints first, usually by injection. Otherwise the water simply finds its way around the new layer.',
      },
    ],
    related: [
      { service: 'injection-work', text: 'Stop the leak in a single crack or joint.' },
      { service: 'concrete-repair', text: 'Repair concrete that the water has already damaged.' },
      { service: 'concrete-investigation', text: 'Find out where the water gets in and what it has done.' },
      { service: 'groundwork-excavation', text: 'Dig out the outside of the wall, so that we can seal it there.' },
    ],
  },

  roofing: {
    meta: {
      title: 'Flat roof repair and renewal',
      description:
        'Leaks, blisters or puddles on your flat roof? We inspect it, then repair or renew the covering, the edges and the details that let water in.',
    },
    titleMuted: 'for flat roofs and roof terraces.',
    lead: 'We repair and renew flat roofs and terraces, and tell you honestly which of the two your roof needs.',
    cta: 'Discuss your roof',
    hero: {
      image: photos.areaWaterproofing,
      placeholder: areaWaterproofingPlaceholder,
      alt: 'Roofers in hard hats laying and torching bituminous membrane across a large flat roof',
      position: '85% 50%',
      positionWide: '50% 60%',
    },
    signs: {
      kind: 'signs',
      lead: 'By the time water drips inside, it has often been in the roof for a while.',
      items: [
        {
          title: 'Stains on the ceiling',
          text: 'Brown rings, or drips after a heavy shower.',
        },
        {
          title: 'Blisters and open seams',
          text: 'A covering that bulges, cracks or comes loose where two strips meet.',
        },
        {
          title: 'Puddles that stay',
          text: 'Water that is still on the roof long after the rain has stopped.',
        },
        {
          title: 'Loose edges',
          text: 'Roof edges, and the details around rooflights and pipes, that have come away.',
        },
      ],
    },
    background: {
      eyebrow: 'The whole roof',
      title: 'A leak is rarely',
      titleMuted: 'only a hole.',
      lead: 'The covering you see is one part. What lies under it and where it ends matter just as much.',
      items: [
        {
          title: 'The covering',
          text: 'Usually bituminous or synthetic membrane. What suits your roof depends on its use and on what is already there.',
        },
        {
          title: 'The layers below',
          text: 'Wet insulation, a missing vapour barrier or too little slope can ruin a new covering early.',
        },
        {
          title: 'The edges',
          text: 'Many leaks start at edges, drains and openings. That is where we take the most time.',
        },
      ],
    },
    steps: {
      lead: 'We look under the covering before we advise you.',
      items: [
        'We inspect the covering, the layers below, the drains and the edges.',
        'We remove what is damaged, or prepare the existing covering for a new one.',
        'We lay the new covering, with insulation and a vapour barrier where they are needed.',
        'We finish the edges, drains and openings, and check that the roof is watertight.',
      ],
    },
    audiences: {
      owners: 'You hear whether a local repair will do, or whether renewing the roof makes more sense.',
      contractors: 'We make the flat roof or terrace of your project watertight, details included.',
      industry: 'We work on the roof of your hall or car park in sections, so the space below can stay in use where possible.',
    },
    faq: [
      {
        question: 'Do I need a whole new roof?',
        answer:
          'Not always. If the covering is sound and the damage is local, a repair can be enough. If water has got into the layers below, renewing it is the better choice. The inspection shows which one applies.',
      },
      {
        question: 'Can you make a roof terrace watertight?',
        answer:
          'Yes. The watertight layer lies under the tiles or paving. The edges and the threshold of the door need the most care, because that is where terraces tend to leak.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Repair the concrete slab before the new roof goes on.' },
      { service: 'coatings', text: 'Protect terraces and roof details with a coating.' },
      { service: 'concrete-investigation', text: 'Check what years of water have done to the slab.' },
      { service: 'quality-control', text: 'Have the new roof checked before you accept it.' },
    ],
  },

  'facade-renovation': {
    meta: {
      title: 'Facade renovation: brick, stone, concrete',
      description:
        'Dirty, cracked or damp facade? We clean, repair and repoint brick, stone and concrete, and insulate where needed, without losing its character.',
    },
    titleMuted: 'for brick, stone and concrete.',
    lead: 'We clean, repair and repoint facades, so they keep the weather out and look the part again.',
    cta: 'Discuss your facade',
    hero: {
      image: photos.workFacade,
      placeholder: workFacadePlaceholder,
      alt: 'Worker on scaffolding against a historic stone facade',
      position: '50% 50%',
      positionWide: '50% 40%',
    },
    signs: {
      kind: 'signs',
      lead: 'Some of these are only about looks. Others let water into the wall.',
      items: [
        {
          title: 'Dark or green patches',
          text: 'Dirt, algae, or streaks where water runs down the wall.',
        },
        {
          title: 'Joints you can scrape out',
          text: 'Mortar that crumbles or is missing. Rain gets into the wall there.',
        },
        {
          title: 'Cracks and loose pieces',
          text: 'Cracked bricks, loose stone or concrete that breaks away.',
        },
        {
          title: 'Damp indoors',
          text: 'Wet patches on the inside of an outer wall after rain.',
        },
      ],
    },
    background: {
      eyebrow: 'Our approach',
      title: 'Clean and repair,',
      titleMuted: 'and keep the character.',
      lead: 'A facade has two jobs: keeping the weather out and looking good. We take care of both.',
      items: [
        {
          title: 'Cleaned with care',
          text: 'Soft brick needs something different from hard concrete. We match the method to the material.',
        },
        {
          title: 'Repaired to match',
          text: 'We repair bricks, stone and concrete, rake out weak joints and fill them with a mortar that suits the wall.',
        },
        {
          title: 'Insulated where it fits',
          text: 'If you want to insulate as well, we choose a system that lets the wall dry out.',
        },
      ],
    },
    steps: {
      lead: 'We try the cleaning method on a small area first.',
      items: [
        'We look at the material, the joints and the damage, and at where water gets in.',
        'We clean the facade with a method that suits the material.',
        'We repair damaged parts and repoint the joints.',
        'We insulate and finish the facade where that is part of the plan, and protect it against water.',
      ],
    },
    audiences: {
      owners: 'Damage, dirt and worn joints are dealt with from the same scaffold, instead of one after the other.',
      contractors: 'We take care of the cleaning, the repairs and the joints within your renovation.',
      industry: 'We agree access, entrances and screening beforehand, so that visitors and staff can keep coming in.',
    },
    faq: [
      {
        question: 'Can cleaning damage my facade?',
        answer:
          'Yes, with the wrong method. Soft brick and natural stone can be harmed by blasting that concrete handles well. That is why we choose the method for the material and try it on a small area first.',
      },
      {
        question: 'Is repointing really necessary?',
        answer:
          'If the joints crumble, yes. Rain gets into the wall through them, and frost does the rest. New joints keep the wall dry and protect the bricks around them.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Repair balconies, lintels and other concrete parts.' },
      { service: 'surface-blasting', text: 'Blast the facade clean where the material can take it.' },
      { service: 'coatings', text: 'Protect the facade with a coating or impregnation.' },
      { service: 'concrete-investigation', text: 'Find out what is wrong with a concrete facade.' },
    ],
  },

  'joint-sealing': {
    meta: {
      title: 'Expansion joint and floor joint sealing',
      description:
        'Cracked sealant, leaking joints or broken joint edges? We repair the edges and seal expansion joints in floors, decks, walls and facades.',
    },
    titleMuted: 'for floors, decks and facades.',
    lead: 'We clean out old joints, repair the edges and seal them again: flexible where the structure moves, solid where traffic rolls over them.',
    cta: 'Discuss your joints',
    hero: {
      image: photos.heroCarParkFloorAfter,
      placeholder: heroCarParkFloorAfterPlaceholder,
      alt: 'Car park floor with a seamless grey coating and white bay markings',
      position: '85% 50%',
      positionWide: '60% 50%',
    },
    signs: {
      kind: 'signs',
      lead: 'A joint is a small detail that can let in a lot of water.',
      items: [
        {
          title: 'Sealant that lets go',
          text: 'Old sealant that is hard, cracked or no longer sticks to the sides.',
        },
        {
          title: 'Water under a joint',
          text: 'Drips or stains below a joint in a deck, a facade or a basement wall.',
        },
        {
          title: 'Broken edges',
          text: 'Concrete that crumbles along an expansion joint, or a joint full of dirt.',
        },
        {
          title: 'Bumps under the wheels',
          text: 'Open joints in a hall floor that trolleys and forklifts catch on.',
        },
      ],
    },
    background: {
      eyebrow: 'Flexible or solid',
      title: 'Does it move?',
      titleMuted: 'That decides the sealant.',
      lead: 'Seal a moving joint with something hard and it cracks. Seal a busy floor joint with something soft and the edges break.',
      items: [
        {
          title: 'Flexible, where it moves',
          text: 'Expansion joints open and close with temperature and load. Silicone or polyurethane moves along and stays watertight.',
        },
        {
          title: 'Solid, where it carries traffic',
          text: 'In floors where the joint no longer moves, epoxy fills it and supports the edges under the wheels.',
        },
        {
          title: 'Clean, and deep enough',
          text: 'Sealant holds on clean, sound edges and at the right depth. We set that depth with a foam backing rod.',
        },
      ],
    },
    steps: {
      lead: 'Most of the work happens before the sealant goes in.',
      items: [
        'We measure the joints and look at how much they move, what drives over them and the state of the edges.',
        'We take out the old sealant, clean the joint and repair broken edges.',
        'We place a backing rod for the right depth, and prime the sides where the system needs it.',
        'We apply the sealant, smooth it and check the result.',
      ],
    },
    audiences: {
      owners: 'Car park decks, basements and facades stay watertight at the spots that move.',
      contractors: 'We seal the joints after the floor, deck or facade is finished, matched to the material on both sides.',
      industry: 'Forklifts and trolleys cross the joints without knocking the edges off.',
    },
    faq: [
      {
        question: 'Why did my last joint seal fail?',
        answer:
          'Usually for one of three reasons: the sealant could not follow the movement, it got old, or it never stuck properly to the edges. We look at which one it was before we fill the joint again.',
      },
      {
        question: 'Can you seal the expansion joints in a car park?',
        answer:
          'Yes. Those joints have to move and carry traffic at the same time, so we choose a system made for both and repair the edges first.',
      },
    ],
    related: [
      { service: 'resin-floors', text: 'Renew the floor and its joints together.' },
      { service: 'concrete-repair', text: 'Repair larger damage along the joint.' },
      { service: 'injection-work', text: 'Seal cracks that were never meant to be joints.' },
      { service: 'road-surface-repair', text: 'Repair the concrete slabs outside as well.' },
    ],
  },
};
