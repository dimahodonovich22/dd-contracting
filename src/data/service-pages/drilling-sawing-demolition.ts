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
    meta: {
      title: 'Concrete drilling and sawing for openings',
      description:
        'Need an opening in concrete for a pipe, door or staircase? We drill and saw through reinforced concrete with clean edges and little vibration.',
    },
    titleMuted: 'for precise openings.',
    lead: 'We make openings in walls and floors, from a single pipe to a whole staircase, with clean edges and little vibration.',
    cta: 'Discuss your opening',
    hero: {
      image: photos.areaDrillingSawing,
      placeholder: areaDrillingSawingPlaceholder,
      alt: 'Diamond core drill mounted on a concrete wall, with a drilled-out core and a finished opening beside it',
      position: '45% 50%',
      positionWide: '50% 40%',
    },
    signs: {
      kind: 'situations',
      lead: 'Whatever has to go through the concrete, the opening has to be in the right place the first time.',
      items: [
        {
          title: 'Pipes, ducts or cables',
          text: 'Round holes through walls and floors, up to the size your installation needs.',
        },
        {
          title: 'A door or window',
          text: 'A new opening in a concrete wall, or an existing one made larger.',
        },
        {
          title: 'A staircase or lift',
          text: 'A large opening in a floor slab, cut out in sections.',
        },
        {
          title: 'Joints and channels',
          text: 'Straight saw cuts in floors, for joints, drains or trenches.',
        },
      ],
    },
    background: {
      eyebrow: 'The technique',
      title: 'Drill a circle,',
      titleMuted: 'saw a straight line.',
      lead: 'Diamond tools cut through concrete and steel alike. There is no hammering, which spares the structure and the neighbours.',
      items: [
        {
          title: 'Core drilling',
          text: 'A hollow drill cuts a round hole and takes the core out in one piece. For pipes, ducts and anchors.',
        },
        {
          title: 'Wall and floor sawing',
          text: 'A diamond blade on a rail for walls, or on wheels for floors. For doors, stairs and long cuts.',
        },
        {
          title: 'Can it be cut there?',
          text: 'An opening can cut through steel that the structure needs. We want that answered before the saw starts.',
        },
      ],
    },
    steps: {
      lead: 'Check, mark, cut, clear.',
      items: [
        'We go through the position and size of the opening with you, and what it means for the structure.',
        'We locate reinforcement, pipes and cables in the concrete, and mark the cuts.',
        'We protect the surroundings, place supports where needed and arrange how the water is collected.',
        'We drill or saw the opening, and take the pieces out under control.',
        'We finish the edges if your next step needs it.',
      ],
    },
    audiences: {
      owners: 'A new door, duct or staircase in an existing concrete building, without breaking open more than needed.',
      contractors: 'Send us the drawing with the openings. We plan the drilling and sawing into your schedule.',
      industry: 'Little vibration and little dust, which matters when machines or people are working next door.',
    },
    faq: [
      {
        question: 'Can you cut through reinforced concrete?',
        answer:
          'Yes, diamond tools go through the steel as well. The real question is whether the structure can do without that steel. If not, the structure around the opening has to be strengthened.',
      },
      {
        question: 'Will there be a lot of dust?',
        answer:
          'Usually not. We mostly drill and saw with water, which cools the tool and binds the dust. We collect the water and cover what has to stay dry.',
      },
    ],
    related: [
      { service: 'externally-bonded-reinforcement', text: 'Strengthen the slab or wall around the new opening.' },
      { service: 'steel-structures', text: 'Place a beam or frame above the opening.' },
      { service: 'concrete-investigation', text: 'Find out what is inside the concrete before you cut it.' },
      { service: 'joint-sealing', text: 'Seal sawn joints and the gaps around pipes.' },
    ],
  },

  demolition: {
    meta: {
      title: 'Selective demolition inside buildings',
      description:
        'One wall, floor or section has to go and the rest stays? We remove concrete piece by piece, support what stays and limit dust and vibration.',
    },
    titleMuted: 'that leaves the rest intact.',
    lead: 'We take out walls, floors and other parts of a structure, piece by piece, while the rest of the building stays standing.',
    cta: 'Discuss your demolition work',
    hero: {
      image: photos.workConcreteCutting,
      placeholder: workConcreteCuttingPlaceholder,
      alt: 'Worker in a hard hat and gloves cutting a concrete slab with an angle grinder inside a building',
      position: '40% 50%',
      positionWide: '50% 60%',
    },
    signs: {
      kind: 'situations',
      lead: 'This is not about knocking down a building. It is about removing exactly the right part of it.',
      items: [
        {
          title: 'A new layout',
          text: 'Walls, floors or stairs that stand in the way of a new use.',
        },
        {
          title: 'One part has to go',
          text: 'A section of the structure comes out, and everything around it stays.',
        },
        {
          title: 'Too far gone to repair',
          text: 'Damaged concrete that has to be removed and replaced.',
        },
        {
          title: 'People next door',
          text: 'Demolition in a building where other rooms or floors are in use.',
        },
      ],
    },
    background: {
      eyebrow: 'What matters',
      title: 'The part that stays',
      titleMuted: 'gets the most care.',
      lead: 'Take out one element and the weight above it has to go somewhere else. That is where every plan starts.',
      items: [
        {
          title: 'What carries what?',
          text: 'We need to know how the loads run before anything comes out, and support the structure where that is needed.',
        },
        {
          title: 'How much can the place take?',
          text: 'Sawing is quieter and gentler than breaking. We choose the method for the noise, dust and vibration you can accept.',
        },
        {
          title: 'Where does it all go?',
          text: 'Rubble leaves by a route we agree beforehand. We keep concrete, steel and other materials apart.',
        },
      ],
    },
    steps: {
      lead: 'Nothing comes out until the order of work is clear.',
      items: [
        'We study the structure: what carries load, which pipes and cables run through it and which materials are in it.',
        'We plan the order of work, with temporary supports where they are needed.',
        'We close off the area, check that pipes and cables are disconnected and protect what stays.',
        'We remove the parts one by one, by sawing, breaking or crushing.',
        'We clear the rubble and leave the edges ready for the next step.',
      ],
    },
    audiences: {
      owners: 'You can change the layout of a concrete building without starting again from the ground.',
      contractors: 'You get the space back cleared, with the edges ready for your next trade.',
      industry: 'We agree working hours, screening and routes with you, so that the rest of the site can carry on.',
    },
    faq: [
      {
        question: 'Can a load-bearing wall be removed?',
        answer:
          'Often, yes, once a structural calculation shows what will carry the load instead. We support the structure until the new beam or frame has taken over.',
      },
      {
        question: 'How do you limit noise and dust?',
        answer:
          'Mostly by choosing the right method: sawing gives less vibration than breaking. We also screen off the area. Tell us who is working or living next to it, and we take that into account.',
      },
    ],
    related: [
      { service: 'steel-structures', text: 'Place the beam or frame that takes over the load.' },
      { service: 'concrete-repair', text: 'Repair the edges of the concrete that stays.' },
      { service: 'groundwork-excavation', text: 'Continue below ground after the demolition.' },
      { service: 'concrete-investigation', text: 'Find out whether a part can be saved after all.' },
    ],
  },
};
