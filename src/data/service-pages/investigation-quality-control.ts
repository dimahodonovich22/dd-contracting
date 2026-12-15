/**
 * Service pages of the area "Investigation & quality control": concrete investigation and inspection, and
 * independent quality control.
 *
 * Header photos, both supplied by the client and both used elsewhere on the site until DD Contracting
 * supplies more: two inspectors at a cracked car park column (also "Our approach" on the homepage) and
 * an air content meter on fresh concrete (also this area's card). The "typical signs" cards are text only.
 */
import { photos, approachInspectionPlaceholder, areaResearchPlaceholder } from '../photos';
import type { ServicePageData } from './types';

export const investigationQualityControlPages: Record<string, ServicePageData> = {
  'concrete-investigation': {
    meta: {
      title: 'Concrete investigation and testing',
      description:
        'Not sure why your concrete is cracking or rusting? We inspect, measure and take cores, and give you a report with a proposal for the repair.',
    },
    titleMuted: 'before you pay for a repair.',
    lead: 'We find out what is wrong with the concrete, why, and how far it has gone. You get a report with a proposal for the repair.',
    cta: 'Discuss your investigation',
    hero: {
      image: photos.approachInspection,
      placeholder: approachInspectionPlaceholder,
      alt: 'Two inspectors in hard hats examining a cracked concrete column in a car park, one holding a tablet',
      // On tablets this crop keeps the ceiling lights out from behind the breadcrumb (measured ≥ 5.1:1 at
      // 768–900 px; at 50% it was 4.3:1). Phones show the full height of the square photo anyway.
      position: '45% 65%',
      positionWide: '50% 30%',
      brightTop: true,
    },
    signs: {
      kind: 'situations',
      lead: 'You have to make a decision about a structure, and you want facts before you do.',
      items: [
        {
          title: 'Damage, but no explanation',
          text: 'Cracks, rust stains or loose concrete, and nobody can tell you why.',
        },
        {
          title: 'A repair is planned',
          text: 'You want to know what has to be done before you ask for prices.',
        },
        {
          title: 'An ageing structure',
          text: 'A car park, balconies or a hall with years of water and salt behind them.',
        },
        {
          title: 'A building changes hands',
          text: 'You are buying, selling or taking over, and the state of the concrete matters.',
        },
      ],
    },
    background: {
      eyebrow: 'What we measure',
      title: 'Three measurements',
      titleMuted: 'that explain most damage.',
      lead: 'From the outside, different problems can look the same. These numbers tell them apart.',
      items: [
        {
          title: 'Carbonation depth',
          text: 'How deep the concrete has lost its natural protection, and whether that has reached the steel.',
        },
        {
          title: 'Chloride content',
          text: 'How much salt has got in, from de-icing or sea air, at the depth of the steel.',
        },
        {
          title: 'Cover and cores',
          text: 'How much concrete covers the steel, and what a drilled core shows about the inside.',
        },
      ],
    },
    steps: {
      lead: 'You know beforehand what we measure and why.',
      items: [
        'We discuss what you want to know and the history of the structure, and read the plans and reports you have.',
        'We inspect the structure, map the damage and choose where to measure.',
        'We take measurements and samples on site: cover, carbonation and drilled cores.',
        'You receive a report with our findings and a proposal for the repair.',
      ],
    },
    audiences: {
      owners: 'A report you can use to compare quotations and to explain the repair to co-owners.',
      contractors: 'You know what is behind the surface before you plan and price your work.',
      industry: 'Measurements show which repairs are urgent and which can wait, so you can spread the work.',
    },
    faq: [
      {
        question: 'What do I get at the end?',
        answer:
          'A report that tells you where the structure is damaged, why, and how far the damage has gone. It includes a proposal for the repair.',
      },
      {
        question: 'Does the investigation damage the structure?',
        answer:
          'Hardly. We take many measurements from the surface. Where we drill a core or open up the concrete, the spot is small and we close it afterwards.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Have the damage repaired, starting with its cause.' },
      { service: 'externally-bonded-reinforcement', text: 'Strengthen the structure if it turns out to fall short.' },
      { service: 'waterproofing', text: 'Stop the water that the investigation brings to light.' },
      { service: 'coatings', text: 'Protect sound concrete against further carbonation and salt.' },
    ],
  },

  'quality-control': {
    meta: {
      title: 'Independent checks of construction work',
      description:
        'About to accept completed work, or in doubt about it? We check it against what was agreed and give you a documented result, whoever did the work.',
    },
    titleMuted: 'of completed work.',
    lead: 'We check completed work against what was agreed, and put the result on paper. Also when another contractor did the work.',
    cta: 'Discuss your quality check',
    hero: {
      image: photos.areaResearch,
      placeholder: areaResearchPlaceholder,
      alt: 'Gloved hand on a pressure-type air meter used to test fresh concrete on site',
      position: '62% 50%',
      positionWide: '50% 50%',
    },
    signs: {
      kind: 'situations',
      lead: 'Once a floor is covered or a wall is painted, it is hard to see what is underneath.',
      items: [
        {
          title: 'You are about to accept',
          text: 'The work is finished, and you want to know that it is what you ordered.',
        },
        {
          title: 'You have doubts',
          text: 'Something does not look right in work that has only just been done.',
        },
        {
          title: 'Several contractors',
          text: 'Everyone did a part, and all of it has to meet the same specification.',
        },
        {
          title: 'You need it on paper',
          text: 'A record for the building file, or for maintenance later on.',
        },
      ],
    },
    background: {
      eyebrow: 'What we check',
      title: 'Not an opinion,',
      titleMuted: 'but a comparison.',
      lead: 'We put two things side by side: what was agreed and what was built.',
      items: [
        {
          title: 'Against what was agreed',
          text: 'The specification, the chosen system and the instructions of the manufacturer.',
        },
        {
          title: 'With measurements',
          text: 'Layer thickness, adhesion, concrete cover: where it can be measured, we measure it.',
        },
        {
          title: 'Whoever did the work',
          text: 'We check our own trades and those of others by the same specification.',
        },
      ],
    },
    steps: {
      lead: 'Clear agreements first, so there is no argument about the result.',
      items: [
        'We agree with you what we check, against which specification, and when.',
        'We inspect the work on site and measure what can be measured.',
        'We record what we find, with photos and measurements.',
        'You receive a report, with a list of points to put right where there are any.',
      ],
    },
    audiences: {
      owners: 'You do not have to be a technician to know whether the work is right.',
      contractors: 'A documented check that you can hand to your client together with the work.',
      industry: 'A clear record of what was checked, when, and against which specification.',
    },
    faq: [
      {
        question: 'Do you also check the work of other contractors?',
        answer:
          'Yes. We look at what was specified and at what has been built. Who built it makes no difference.',
      },
      {
        question: 'When should I call you in?',
        answer:
          'Before you accept the work, and preferably earlier. Some things can only be checked while they are still visible, such as the prepared surface under a floor or coating.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Have the points from the report repaired.' },
      { service: 'resin-floors', text: 'Check a new floor for thickness, adhesion and finish.' },
      { service: 'coatings', text: 'Measure the thickness and adhesion of a coating.' },
      { service: 'waterproofing', text: 'Check the sealing before it disappears from view.' },
    ],
  },
};
