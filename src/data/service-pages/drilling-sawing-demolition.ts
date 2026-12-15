/**
 * Service pages of the area "Drilling, sawing & demolition": concrete drilling and sawing, and demolition.
 *
 * Header photos, until DD Contracting supplies photos of its own work: the client's photo of a diamond
 * core drill (also this area's card) and a stock photo of a worker cutting concrete (demolition). The
 * "typical signs" cards are text only.
 */
import { photos, areaDrillingSawingPlaceholder, workConcreteCuttingPlaceholder } from '../photos';
import type { ServicePageData } from './types';

export const drillingSawingDemolitionPages: Record<string, ServicePageData> = {
  'concrete-drilling-sawing': {
    titleMuted: 'for precise openings.',
    hero: {
      image: photos.areaDrillingSawing,
      placeholder: areaDrillingSawingPlaceholder,
      alt: 'Diamond core drill mounted on a concrete wall, with a drilled-out core and a finished opening beside it',
      position: '45% 50%',
      positionWide: '50% 40%',
    },
    signs: {
      lead: 'These are the situations that usually call for drilling or sawing.',
      items: [
        {
          title: 'New pipes or cables',
          text: 'Penetrations through walls and floors for pipes, ducts or cables.',
        },
        {
          title: 'A new door or window',
          text: 'An opening in a concrete wall for a door, a window or a gate.',
        },
        {
          title: 'A stairwell or shaft',
          text: 'A larger opening in a floor slab, for a staircase, a lift or a shaft.',
        },
        {
          title: 'Joints and channels',
          text: 'Saw cuts in floors, for joints, drainage channels or trenches.',
        },
      ],
    },
    background: {
      eyebrow: 'The technique',
      title: 'Drill or saw,',
      titleMuted: 'depending on the opening.',
      lead: 'Diamond tools cut through concrete and reinforcement with clean edges and little vibration, which spares the structure around the opening.',
      items: [
        {
          title: 'Core drilling',
          text: 'A hollow diamond bit cuts a round hole and takes the core out in one piece. It suits penetrations for pipes, ducts and anchors.',
        },
        {
          title: 'Wall and floor sawing',
          text: 'A diamond blade cuts straight lines: with a saw on a rail for walls, and a saw on wheels for floors.',
        },
        {
          title: 'The structure first',
          text: 'An opening can interrupt reinforcement that the structure needs. Whether that is possible, and whether strengthening is required, is established before anything is cut.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The technique follows from the opening, the element and the access.',
      items: [
        'Determining the position and size of the opening, and what it means for the structure.',
        'Locating reinforcement, pipes and cables in the element, and marking out the cuts.',
        'Setting up: placing supports where needed, protecting the surroundings and arranging the collection of water.',
        'Drilling or sawing the opening, and removing the cores or cut pieces in a controlled way.',
        'Finishing the edges where the new use requires it.',
      ],
    },
    faq: [
      {
        question: 'Can reinforced concrete be drilled and sawn?',
        answer:
          'Yes. Diamond tools cut through concrete and steel reinforcement alike. What matters is whether the reinforcement may be cut at that spot, so that is established first.',
      },
      {
        question: 'Does drilling and sawing cause a lot of dust?',
        answer:
          'Usually not. Diamond drilling and sawing are mostly done with water, which cools the tool and binds the dust. The water is collected and the surroundings are protected.',
      },
    ],
    related: [
      { service: 'externally-bonded-reinforcement', text: 'Strengthening the structure around a new opening.' },
      { service: 'steel-structures', text: 'Steel beams and frames that support a new opening.' },
      { service: 'concrete-investigation', text: 'Establishing the condition of the concrete before it is cut.' },
      { service: 'joint-sealing', text: 'Sealing sawn joints and the gaps around penetrations.' },
    ],
  },

  demolition: {
    titleMuted: 'controlled and selective.',
    hero: {
      image: photos.workConcreteCutting,
      placeholder: workConcreteCuttingPlaceholder,
      alt: 'Worker in a hard hat and gloves cutting a concrete slab with an angle grinder inside a building',
      position: '40% 50%',
      positionWide: '50% 60%',
    },
    signs: {
      lead: 'These are the situations that usually call for selective demolition.',
      items: [
        {
          title: 'A new layout',
          text: 'Walls, floors or stairs that have to make room for a new use.',
        },
        {
          title: 'Part of a structure',
          text: 'One element or section has to be removed, while the rest stays standing.',
        },
        {
          title: 'Beyond repair',
          text: 'Damaged concrete that can no longer be repaired and has to be replaced.',
        },
        {
          title: 'A building in use',
          text: 'Demolition inside a building where other parts stay in use.',
        },
      ],
    },
    background: {
      eyebrow: 'The principle',
      title: 'Remove one part,',
      titleMuted: 'keep the rest intact.',
      lead: 'Selective demolition removes exactly what has to go. Most of the care goes into everything that stays.',
      items: [
        {
          title: 'Loads first',
          text: 'Removing an element changes how loads travel through a building. What carries what, and what has to be supported, is established first.',
        },
        {
          title: 'A method to suit the place',
          text: 'Sawing, breaking or crushing: the method follows from the element, the access, and how much noise, dust and vibration the surroundings can take.',
        },
        {
          title: 'Clearing as planned',
          text: 'Rubble leaves the building along a planned route, with concrete, steel and other materials kept apart.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The method follows from the structure and its surroundings.',
      items: [
        'Studying the structure: what is load-bearing, which pipes and cables run through it and which materials are present.',
        'Drawing up the order of work, with temporary supports where they are needed.',
        'Closing off the area, checking that pipes and cables are disconnected, and protecting what stays.',
        'Removing the elements piece by piece, by sawing, breaking or crushing.',
        'Clearing the rubble and leaving the edges ready for the next stage.',
      ],
    },
    faq: [
      {
        question: 'Can a load-bearing wall be removed?',
        answer:
          'Often it can, once it is clear how the loads will be carried afterwards. That follows from a structural calculation. The structure is supported during the work, until the new beam or frame has taken over.',
      },
      {
        question: 'How are noise, dust and vibration limited?',
        answer:
          'Mainly through the choice of method. Sawing causes less vibration than breaking, and areas can be screened off to contain dust. What the surroundings can take is discussed before the work starts.',
      },
    ],
    related: [
      { service: 'steel-structures', text: 'Beams and frames that take over the load of a removed wall.' },
      { service: 'concrete-repair', text: 'Repairing the concrete at the edges of what stays.' },
      { service: 'groundwork-excavation', text: 'Excavating and backfilling after the demolition.' },
      { service: 'concrete-investigation', text: 'Establishing whether an element can be repaired or has to go.' },
    ],
  },
};
