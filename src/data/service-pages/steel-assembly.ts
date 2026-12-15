/**
 * Service pages of the area "Steel & assembly": steel structures and assembly work.
 *
 * Header photos, until DD Contracting supplies photos of its own work: the stock steel frame (also this
 * area's card and the header of the grouting page) and a stock photo of a welder. The "typical signs"
 * cards are text only.
 */
import { photos, areaSteelPlaceholder, approachExecutionPlaceholder } from '../photos';
import type { ServicePageData } from './types';

export const steelAssemblyPages: Record<string, ServicePageData> = {
  'steel-structures': {
    titleMuted: 'that carry the load.',
    hero: {
      image: photos.areaSteel,
      placeholder: areaSteelPlaceholder,
      alt: 'Steel frame of a building under construction against a blue sky',
      position: '40% 50%',
      positionWide: '50% 45%',
    },
    signs: {
      lead: 'These are the situations that usually call for a steel structure.',
      items: [
        {
          title: 'A wall has to go',
          text: 'A load-bearing wall makes way for an open space, and a beam or frame has to take over.',
        },
        {
          title: 'An extra floor or platform',
          text: 'A mezzanine, platform or walkway inside an existing hall.',
        },
        {
          title: 'Heavier loads',
          text: 'Machines, storage or installations that the existing structure cannot carry.',
        },
        {
          title: 'An extension or canopy',
          text: 'An extension, canopy or frame added to an existing building.',
        },
      ],
    },
    background: {
      eyebrow: 'Why steel',
      title: 'Strong and slender,',
      titleMuted: 'made to measure.',
      lead: 'Steel carries heavy loads with slender sections, and a large part of the work is done before it reaches the site.',
      items: [
        {
          title: 'Prepared off site',
          text: 'The parts are cut, drilled and welded in a workshop, so less work remains on site.',
        },
        {
          title: 'Connected to what is there',
          text: 'In an existing building, the connection with concrete or masonry deserves as much attention as the steel itself.',
        },
        {
          title: 'Protected for its use',
          text: 'A coating or galvanising protects the steel against corrosion. Where fire resistance is required, that is part of the design.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The structure follows from the loads, the spans and what is already there.',
      items: [
        'Establishing the loads, the spans and the condition of the existing structure.',
        'The technical design: a structural calculation, and drawings of the parts and connections.',
        'Checking the dimensions on site, then fabricating and protecting the parts.',
        'Placing and connecting the structure on site, with temporary supports where they are needed.',
        'Grouting the base plates where needed, touching up the protection and checking the connections.',
      ],
    },
    faq: [
      {
        question: 'Can steel be added to an existing building?',
        answer:
          'Yes, and that is often the reason to choose it: the parts are light for what they carry and can be brought in separately. Whether the existing walls and foundations can take the extra load is checked in the design.',
      },
      {
        question: 'How is the steel protected against rust?',
        answer:
          'With a coating system or by galvanising, depending on where the steel is used. A dry interior asks for something different from a car park or an outdoor structure.',
      },
    ],
    related: [
      { service: 'grouting', text: 'Full, even support under column base plates.' },
      { service: 'demolition', text: 'Removing the wall or floor that the steel replaces.' },
      { service: 'coatings', text: 'Protecting steel against corrosion.' },
      { service: 'externally-bonded-reinforcement', text: 'Strengthening existing concrete instead of adding steel.' },
    ],
  },

  'assembly-work': {
    titleMuted: 'where the parts come together.',
    hero: {
      image: photos.approachExecution,
      placeholder: approachExecutionPlaceholder,
      alt: 'Welder in a protective mask joining steel, surrounded by sparks',
      position: '55% 50%',
      positionWide: '50% 70%',
    },
    signs: {
      lead: 'These are the situations that usually call for assembly work.',
      items: [
        {
          title: 'Steel ready to be placed',
          text: 'Beams, columns or frames that have been fabricated and have to be installed.',
        },
        {
          title: 'Stairs, railings, walkways',
          text: 'Elements that have to be fixed safely to the existing structure.',
        },
        {
          title: 'Prefabricated elements',
          text: 'Building elements that arrive ready-made and have to be set and fixed in place.',
        },
        {
          title: 'A difficult spot',
          text: 'A place that is hard to reach, or a building that stays in use during the work.',
        },
      ],
    },
    background: {
      eyebrow: 'What it takes',
      title: 'Good assembly',
      titleMuted: 'starts before the lifting.',
      lead: 'On site, the parts have to fit, arrive in the right order and be held safely until they are fixed.',
      items: [
        {
          title: 'Measured beforehand',
          text: 'Dimensions are checked on site before the parts arrive, because an existing building is rarely perfectly straight.',
        },
        {
          title: 'In the right order',
          text: 'The order of placing decides where elements wait, how they are lifted and when the structure is stable.',
        },
        {
          title: 'Fixed as designed',
          text: 'Bolted, welded or anchored: the connection follows from the design, the loads and the material it is fixed to.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The equipment follows from the elements and the access to the site.',
      items: [
        'Checking the drawings, the dimensions on site and the access for transport and lifting.',
        'Planning the order of work, the lifting equipment and the temporary supports.',
        'Placing and aligning the elements.',
        'Fixing the connections by bolting, welding or anchoring, as the design prescribes.',
        'Checking the alignment and the connections, and finishing the details.',
      ],
    },
    faq: [
      {
        question: 'What has to be ready before assembly starts?',
        answer:
          'The supports or foundations, the access for transport and lifting equipment, and the final drawings. These points are gone through during the preparation.',
      },
      {
        question: 'Is welding on site always needed?',
        answer:
          'No. Many connections are bolted, which avoids hot work in the building. Welding is used where the design asks for it.',
      },
    ],
    related: [
      { service: 'grouting', text: 'Filling the space under base plates and bearings.' },
      { service: 'concrete-drilling-sawing', text: 'Drilling the holes for anchors and fixings.' },
      { service: 'coatings', text: 'Protecting steel after it has been assembled.' },
      { service: 'quality-control', text: 'A documented check of the completed assembly.' },
    ],
  },
};
