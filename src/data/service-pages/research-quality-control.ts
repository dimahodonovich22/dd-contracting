/**
 * Service pages of the area "Research & quality control": concrete investigation and inspection, and
 * independent quality control.
 *
 * Header photos, both supplied by the client and both used elsewhere on the site until DD Contracting
 * supplies more: two inspectors at a cracked car park column (also "Our approach" on the homepage) and
 * an air content meter on fresh concrete (also this area's card). The "typical signs" cards are text only.
 */
import { photos, approachInspectionPlaceholder, areaResearchPlaceholder } from '../photos';
import type { ServicePageData } from './types';

export const researchQualityControlPages: Record<string, ServicePageData> = {
  'concrete-investigation': {
    titleMuted: 'before anything is repaired.',
    hero: {
      image: photos.approachInspection,
      placeholder: approachInspectionPlaceholder,
      alt: 'Two inspectors in hard hats examining a cracked concrete column in a car park, one holding a tablet',
      // On tablets this crop keeps the ceiling lights out from behind the breadcrumb (measured ≥ 5.1:1 at
      // 768–900 px; at 50% it was 4.3:1). Phones show the full height of the square photo anyway.
      position: '45% 65%',
      positionWide: '50% 30%',
    },
    signs: {
      lead: 'These are the situations that usually call for a concrete investigation.',
      items: [
        {
          title: 'Damage without a clear cause',
          text: 'Cracks, spalling or rust stains, and no clear picture of why they appear.',
        },
        {
          title: 'Before a repair or renovation',
          text: 'A repair or a change of use is planned, and the condition of the structure has to be known first.',
        },
        {
          title: 'An ageing structure',
          text: 'Car parks, balconies or industrial buildings exposed to water and salts for many years.',
        },
        {
          title: 'Before a purchase or takeover',
          text: 'A building changes hands, and the condition of its concrete matters.',
        },
      ],
    },
    background: {
      eyebrow: 'What is measured',
      title: 'Measurements',
      titleMuted: 'that explain the damage.',
      lead: 'An investigation shows why concrete deteriorates and how far the damage has gone, so that the repair addresses the cause.',
      items: [
        {
          title: 'Carbonation depth',
          text: 'How far carbonation has advanced from the surface, and whether it has reached the reinforcement.',
        },
        {
          title: 'Chloride content',
          text: 'How much chloride from de-icing salts or sea air the concrete contains at the depth of the steel.',
        },
        {
          title: 'Cover and cores',
          text: 'How much concrete covers the reinforcement, and what drilled cores show about the condition of the concrete.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. What is measured, and where, follows from the question and the structure.',
      items: [
        'Discussing the question and the history of the structure, and studying plans and earlier reports.',
        'A visual inspection: mapping the damage and choosing where to measure and take samples.',
        'Measurements and sampling on site, such as cover measurements, carbonation tests and drilled cores.',
        'A report with the findings and a proposal for the repair.',
      ],
    },
    faq: [
      {
        question: 'What do I receive after an investigation?',
        answer:
          'A report with the findings: where the structure is damaged, why, and how far the damage has gone, together with a proposal for the repair.',
      },
      {
        question: 'Does an investigation damage the structure?',
        answer:
          'Hardly. Many measurements are taken from the surface. Where cores are drilled or concrete is opened up, the spots are small and are repaired afterwards.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'The repair that follows from the investigation.' },
      {
        service: 'externally-bonded-reinforcement',
        text: 'Strengthening where the investigation shows that the structure falls short.',
      },
      { service: 'waterproofing', text: 'Stopping the water that the investigation shows is getting in.' },
      { service: 'coatings', text: 'Protecting concrete against further carbonation and chlorides.' },
    ],
  },

  'quality-control': {
    titleMuted: 'of completed work.',
    hero: {
      image: photos.areaResearch,
      placeholder: areaResearchPlaceholder,
      alt: 'Gloved hand on a pressure-type air meter used to test fresh concrete on site',
      position: '62% 50%',
      positionWide: '50% 50%',
    },
    signs: {
      lead: 'These are the situations that usually call for an independent check.',
      items: [
        {
          title: 'Before acceptance',
          text: 'Work is about to be handed over, and you want to know that it meets what was agreed.',
        },
        {
          title: 'Doubts about finished work',
          text: 'Signs of defects in work that has only just been completed.',
        },
        {
          title: 'Several contractors',
          text: 'Work by different contractors that has to be checked against the same specification.',
        },
        {
          title: 'A record for the file',
          text: 'A documented record of the work, for the building file or for later maintenance.',
        },
      ],
    },
    background: {
      eyebrow: 'What is checked',
      title: 'An objective view',
      titleMuted: 'of completed work.',
      lead: 'Quality control compares completed work with what was specified, and records the result.',
      items: [
        {
          title: 'Against the specification',
          text: 'The work is checked against the agreed specification, the chosen system and the manufacturer’s instructions.',
        },
        {
          title: 'Measured, not assumed',
          text: 'Where possible, results are measured on site, such as layer thickness, adhesion or concrete cover, instead of judged by eye.',
        },
        {
          title: 'Including work by others',
          text: 'The check does not depend on who carried out the work, so it also covers work done by other contractors.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. What is checked follows from the work and its specification.',
      items: [
        'Agreeing what is checked, against which specification, and when.',
        'Inspecting the work on site, with measurements where they apply.',
        'Recording the findings with photos and measurement results.',
        'A report with the findings and, where needed, the points to be put right.',
      ],
    },
    faq: [
      {
        question: 'Can you check work carried out by another contractor?',
        answer:
          'Yes. The check does not depend on who carried out the work: it compares the work with what was specified and records the result.',
      },
      {
        question: 'When is the best moment for a check?',
        answer:
          'Before acceptance, and preferably also during the work, at the stages that are hidden later, such as the prepared substrate before a coating or floor goes on.',
      },
    ],
    related: [
      { service: 'concrete-repair', text: 'Repairs whose quality is checked on completion.' },
      { service: 'resin-floors', text: 'Floors checked for thickness, adhesion and finish.' },
      { service: 'coatings', text: 'Coatings checked for layer thickness and adhesion.' },
      { service: 'waterproofing', text: 'Waterproofing checked before it is covered up.' },
    ],
  },
};
