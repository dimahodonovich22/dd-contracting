/**
 * Service pages of the area "Steel & installation": steel structures and installation work.
 *
 * Header photos, until DD Contracting supplies photos of its own work: the stock steel frame (also this
 * area's card and the header of the grouting page) and a stock photo of a welder. The "typical signs"
 * cards are text only.
 */
import { photos, areaSteelPlaceholder, approachExecutionPlaceholder } from '../photos';
import type { ServicePageData } from './types';

export const steelInstallationPages: Record<string, ServicePageData> = {
  'steel-structures': {
    meta: {
      title: 'Steel structures, from design to site',
      description:
        'Removing a wall, adding a floor or carrying heavier loads? We supply load-bearing steel structures, from technical design to installation.',
    },
    titleMuted: 'that carry the load.',
    lead: 'We take care of beams, frames and platforms in steel, from the technical design to the installation in your building.',
    cta: 'Discuss your steel structure',
    hero: {
      image: photos.areaSteel,
      placeholder: areaSteelPlaceholder,
      alt: 'Steel frame of a building under construction against a blue sky',
      position: '40% 50%',
      positionWide: '50% 45%',
    },
    signs: {
      kind: 'situations',
      lead: 'Steel is often the answer when a building has to do something it was not built for.',
      items: [
        {
          title: 'A wall has to go',
          text: 'You want one open space, and something has to carry what the wall carried.',
        },
        {
          title: 'More floor space',
          text: 'A mezzanine, platform or walkway inside an existing hall.',
        },
        {
          title: 'Heavier loads',
          text: 'Machines, storage or installations that the building cannot carry as it is.',
        },
        {
          title: 'An extension',
          text: 'A canopy, frame or addition to an existing building.',
        },
      ],
    },
    background: {
      eyebrow: 'Why steel',
      title: 'A lot of strength',
      titleMuted: 'in little space.',
      lead: 'Steel carries heavy loads with slim beams, so you lose little height and little floor space.',
      items: [
        {
          title: 'Less work on site',
          text: 'The parts are cut, drilled and welded in a workshop. On site, they mainly have to be placed and fixed.',
        },
        {
          title: 'Tied into your building',
          text: 'The connection with old concrete or masonry needs as much attention as the steel. Old walls are seldom straight.',
        },
        {
          title: 'Protected for its place',
          text: 'Paint or galvanising against rust. If your building asks for fire resistance, we include that in the design.',
        },
      ],
    },
    steps: {
      lead: 'We measure first, so that the steel fits when it arrives.',
      items: [
        'We look at the loads, the spans and the building the steel has to fit into.',
        'We work out the technical design: the calculation, and the drawings of parts and connections.',
        'We check the dimensions on site. Then the parts are made and protected against rust.',
        'We place and connect the structure, with temporary supports where they are needed.',
        'We grout the base plates where needed, touch up the paint and check the connections.',
      ],
    },
    audiences: {
      owners: 'You gain open space or an extra level inside the building you already have.',
      contractors: 'One contractor for the design, the steel and the installation within your project.',
      industry: 'Platforms, frames and supports that are planned around your machines and your production.',
    },
    faq: [
      {
        question: 'Can my existing building carry the steel?',
        answer:
          'That is one of the first things we check in the design. Steel is light for what it carries, but the walls and foundations under it have to be able to take the load.',
      },
      {
        question: 'How do you protect it against rust?',
        answer:
          'With a coating or by galvanising. A dry hall asks for less than a car park or an outdoor canopy, so we choose for the place where the steel will stand.',
      },
    ],
    related: [
      { service: 'grouting', text: 'Fill the gap under the base plates.' },
      { service: 'demolition', text: 'Take out the wall that the steel replaces.' },
      { service: 'coatings', text: 'Protect or renew the paint on steel.' },
      { service: 'externally-bonded-reinforcement', text: 'Strengthen the concrete you already have instead.' },
    ],
  },

  'installation-work': {
    meta: {
      title: 'Installation of steel and building parts',
      description:
        'Beams, stairs, railings or prefabricated parts to install? We measure, lift, align and fix them on site, in the order that keeps the work safe.',
    },
    titleMuted: 'where the parts come together.',
    lead: 'We lift, align and fix steel and building elements on site, from a railing to a complete frame.',
    cta: 'Discuss your installation work',
    hero: {
      image: photos.approachExecution,
      placeholder: approachExecutionPlaceholder,
      alt: 'Welder in a protective mask joining steel, surrounded by sparks',
      position: '55% 50%',
      positionWide: '50% 70%',
    },
    signs: {
      kind: 'situations',
      lead: 'The parts are ready, or will be soon. Now they have to go in the right place.',
      items: [
        {
          title: 'Steel to put up',
          text: 'Beams, columns or a frame that have been made and need to be installed.',
        },
        {
          title: 'Stairs and railings',
          text: 'Stairs, railings and walkways that have to be fixed to the structure.',
        },
        {
          title: 'Prefabricated parts',
          text: 'Building elements that arrive ready-made and only have to be set and fixed.',
        },
        {
          title: 'A difficult spot',
          text: 'Little room, a hard place to reach, or a building that is in use.',
        },
      ],
    },
    background: {
      eyebrow: 'What it takes',
      title: 'It has to fit',
      titleMuted: 'before it goes up.',
      lead: 'Finding out on site that a beam is too long costs a day. Finding out beforehand costs a phone call.',
      items: [
        {
          title: 'Measured on site',
          text: 'We check the real dimensions, because existing buildings are seldom perfectly straight.',
        },
        {
          title: 'In the right order',
          text: 'The order decides how we lift, where parts wait and when the structure can stand by itself.',
        },
        {
          title: 'Fixed as designed',
          text: 'Bolted, welded or anchored: we make the connection that the design asks for.',
        },
      ],
    },
    steps: {
      lead: 'Good preparation keeps the time on site short.',
      items: [
        'We check the drawings, the dimensions on site and the access for transport and lifting.',
        'We plan the order of work, the lifting equipment and the temporary supports.',
        'We place and align the parts.',
        'We bolt, weld or anchor the connections, as the design asks.',
        'We check the alignment and the connections, and finish the details.',
      ],
    },
    audiences: {
      owners: 'Stairs, railings or steel are put in without you having to line up transport, lifting and fixing yourself.',
      contractors: 'We fit our work into your planning, so the trades before and after us know where they stand.',
      industry: 'We agree lifting times and closed areas beforehand, and keep them as limited as the work allows.',
    },
    faq: [
      {
        question: 'What has to be ready before you come?',
        answer:
          'The foundations or supports, a way in for transport and lifting equipment, and the final drawings. We go through that list with you beforehand.',
      },
      {
        question: 'Do you always have to weld on site?',
        answer:
          'No. Many connections are bolted, so there are no sparks in your building. We weld where the design asks for it, and agree the safety measures with you first.',
      },
    ],
    related: [
      { service: 'grouting', text: 'Fill the space under base plates and bearings.' },
      { service: 'concrete-drilling-sawing', text: 'Drill the holes for the anchors.' },
      { service: 'coatings', text: 'Protect the steel once it is in place.' },
      { service: 'quality-control', text: 'Have the connections and alignment checked.' },
    ],
  },
};
