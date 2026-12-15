/**
 * Service pages of the area "Concrete repair & strengthening": concrete repair, externally bonded
 * reinforcement, injection work and grouting.
 *
 * Header photos: concrete repair has a photo supplied by the client. The other three use the closest
 * photos already on the site until DD Contracting supplies photos of its own work for these services:
 * the stock viaduct photo, the stock photo of a crack with rust streaks (also a "typical signs" card on
 * the concrete repair page) and the stock steel frame (also the Steel & assembly card). Their "typical
 * signs" cards are text only for the same reason.
 */
import {
  photos,
  workerColumnRepairPlaceholder,
  workConcreteStructuresPlaceholder,
  signRustStainsCracksPlaceholder,
  areaSteelPlaceholder,
} from '../photos';
import type { ServicePageData } from './types';

export const concreteRepairStrengtheningPages: Record<string, ServicePageData> = {
  'concrete-repair': {
    titleMuted: 'that tackles the cause.',
    hero: {
      image: photos.workerColumnRepair,
      placeholder: workerColumnRepairPlaceholder,
      alt: 'Worker applying repair mortar to a damaged concrete column with exposed reinforcement in a large concrete hall',
      position: '86% 50%',
      positionWide: '90% 50%',
    },
    signs: {
      lead: 'These are the signs that usually lead to a concrete repair.',
      items: [
        {
          title: 'Spalling concrete',
          text: 'Pieces of concrete come loose from balconies, facades, columns or car park decks.',
          image: photos.signSpallingConcrete,
          position: '45% 50%',
        },
        {
          title: 'Exposed reinforcement',
          text: 'Rusty bars become visible where the concrete cover has fallen away.',
          image: photos.signExposedReinforcement,
          position: '65% 50%',
        },
        {
          title: 'Rust stains and cracks',
          text: 'Brown streaks, and cracks that follow the line of the reinforcement.',
          image: photos.signRustStainsCracks,
          position: '50% 30%',
        },
        {
          title: 'Impact damage',
          text: 'Broken edges and corners on columns, slabs or loading areas.',
          image: photos.signImpactDamage,
          position: '55% 50%',
        },
      ],
    },
    background: {
      eyebrow: 'The cause',
      title: 'Why concrete deteriorates,',
      titleMuted: 'and why the cause matters.',
      lead: 'Most concrete damage starts at the reinforcement inside the concrete, long before it shows on the surface.',
      items: [
        {
          title: 'Corroding reinforcement',
          text: 'Concrete protects its steel reinforcement chemically. Carbonation, or chlorides from de-icing salts or sea air, gradually removes that protection, and the steel starts to corrode.',
        },
        {
          title: 'Rust takes up more space',
          text: 'Corrosion products take up more volume than the steel itself. The pressure cracks the concrete and pushes off the cover, which lets in more water and speeds up the damage.',
        },
        {
          title: 'Repair the cause first',
          text: 'Filling a hole without removing contaminated concrete or treating the reinforcement hides the damage for a while. A lasting repair starts from the cause.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The exact method follows from the assessment of the structure.',
      items: [
        'Assessing the damage and, where needed, investigating its cause: carbonation depth, chloride content and concrete cover.',
        'Removing the deteriorated and contaminated concrete down to sound material.',
        'Cleaning the exposed reinforcement and protecting it against further corrosion.',
        'Rebuilding the original profile with a repair mortar suited to the element and its exposure.',
        'Where needed, a protective coating or impregnation to slow down future deterioration.',
      ],
    },
    faq: [
      {
        question: 'Do you investigate the cause before repairing?',
        answer:
          'Yes, wherever the cause is not clear. Measurements such as carbonation depth, chloride content and concrete cover show why the concrete is deteriorating, so the repair addresses that cause and not only the damage that is visible.',
      },
      {
        question: 'Is a cosmetic repair enough?',
        answer:
          'Usually not when the reinforcement is corroding. Filling the surface without removing contaminated concrete and treating the steel leaves the cause in place, and the damage returns. Whether a lighter repair is enough follows from the assessment.',
      },
    ],
    related: [
      { service: 'concrete-investigation', text: 'Finding the cause of the damage before it is repaired.' },
      { service: 'coatings', text: 'Protecting repaired concrete against moisture, wear and chemicals.' },
      { service: 'waterproofing', text: 'Keeping water away from the structure once it is repaired.' },
      { service: 'quality-control', text: 'A documented check of the completed repair.' },
    ],
  },

  'externally-bonded-reinforcement': {
    titleMuted: 'for more load-bearing capacity.',
    hero: {
      image: photos.workConcreteStructures,
      placeholder: workConcreteStructuresPlaceholder,
      alt: 'Underside of a concrete viaduct with its beams and a row of columns',
      position: '50% 50%',
      positionWide: '50% 30%',
    },
    signs: {
      lead: 'These are the situations that usually call for strengthening an existing structure.',
      items: [
        {
          title: 'Higher loads',
          text: 'A change of use brings heavier machinery, storage or traffic than the structure was designed for.',
        },
        {
          title: 'A new opening',
          text: 'An opening cut in a slab or wall interrupts the reinforcement around it.',
        },
        {
          title: 'Weakened reinforcement',
          text: 'Corrosion has reduced the steel, or an investigation shows that the reinforcement falls short.',
        },
        {
          title: 'Deflection or cracking',
          text: 'Beams or slabs that sag or crack more than expected, which calls for a structural check.',
        },
      ],
    },
    background: {
      eyebrow: 'The method',
      title: 'Strength added',
      titleMuted: 'to the outside of the element.',
      lead: 'Externally bonded reinforcement increases the capacity of an existing beam, slab, column or wall without rebuilding it.',
      items: [
        {
          title: 'Fibre strips and fabrics',
          text: 'Carbon or aramid fibre strips and fabrics are very strong in tension and light. Bonded to the element, they work together with the reinforcement already inside it.',
        },
        {
          title: 'Steel plates',
          text: 'Bonded steel plates are the traditional alternative to fibre systems. Which of the two suits an element follows from the design and the conditions on site.',
        },
        {
          title: 'A sound surface',
          text: 'The strengthening is only as good as the concrete it is bonded to. Weak or damaged concrete is repaired and the surface prepared before anything is bonded.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. What is bonded, and where, follows from a structural calculation.',
      items: [
        'Assessing the element and the loads it has to carry; the required strengthening follows from a structural calculation.',
        'Preparing the concrete surface: removing weak layers and coatings, repairing defects and levelling.',
        'Bonding the carbon or aramid fibre strips or fabrics, or the steel plates, with a structural adhesive.',
        'Checking the bond and finishing the surface as required, for example with a protective coating.',
      ],
    },
    faq: [
      {
        question: 'Does strengthening always start with a calculation?',
        answer:
          'Yes. How much strengthening an element needs, and where it goes, follows from a structural calculation based on the loads and the condition of the structure. The work is carried out to that design.',
      },
      {
        question: 'Can damaged concrete be strengthened straight away?',
        answer:
          'Not before it is repaired. The strips, fabrics or plates are bonded to the surface, so deteriorated or contaminated concrete is repaired first and the surface is prepared for the bond.',
      },
      {
        question: 'Will the strengthening be visible?',
        answer:
          'The strips, fabrics or plates sit on the surface of the element. Where appearance or protection requires it, they can be finished, for example with a coating.',
      },
    ],
    related: [
      { service: 'concrete-investigation', text: 'Establishing the condition of the structure before it is strengthened.' },
      { service: 'concrete-drilling-sawing', text: 'Cutting the new opening that the strengthening makes up for.' },
      { service: 'coatings', text: 'Finishing and protecting the strengthened element.' },
      { service: 'quality-control', text: 'A documented check of the completed strengthening.' },
    ],
  },

  'injection-work': {
    titleMuted: 'for cracks, leaks and voids.',
    hero: {
      image: photos.signRustStainsCracks,
      placeholder: signRustStainsCracksPlaceholder,
      alt: 'Crack running down a light concrete wall, with rust-coloured streaks beside it',
      position: '50% 50%',
      positionWide: '50% 40%',
    },
    signs: {
      lead: 'These are the signs that usually lead to injection work.',
      items: [
        {
          title: 'Cracks in load-bearing elements',
          text: 'Cracks in beams, columns, walls or slabs that have to transfer forces again.',
        },
        {
          title: 'Water through cracks',
          text: 'Water seeping through cracks or construction joints in basements, tanks or tunnels.',
        },
        {
          title: 'Damp patches and deposits',
          text: 'Wet patches or white deposits along a crack show that water is passing through it.',
        },
        {
          title: 'Voids and honeycombing',
          text: 'Hollow spots or honeycombing in concrete, or cavities behind a wall.',
        },
      ],
    },
    background: {
      eyebrow: 'The resin',
      title: 'Bond or seal:',
      titleMuted: 'the resin follows the goal.',
      lead: 'Before a crack is injected, the question is what it has to do afterwards: carry load again, or keep water out.',
      items: [
        {
          title: 'Epoxy to bond',
          text: 'Epoxy resin bonds the faces of a dry crack that no longer moves, so the element can transfer forces across it again.',
        },
        {
          title: 'PU and acrylate to seal',
          text: 'Polyurethane and acrylate resins react with water and remain flexible. They stop leaks and seal cracks and joints that still move slightly.',
        },
        {
          title: 'The cause comes first',
          text: 'A crack is a symptom. Why it formed, and whether it is still moving, decide which resin is used and whether other work is needed first.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The resin and the injection method follow from the assessment of the cracks.',
      items: [
        'Mapping the cracks or leaks and choosing the resin: epoxy to bond structurally, PU or acrylate to seal against water.',
        'Setting injection packers along the crack and, where needed, sealing its surface.',
        'Injecting the resin under controlled pressure until the crack or void is filled.',
        'Removing the packers and finishing the surface.',
      ],
    },
    faq: [
      {
        question: 'Can a leaking crack be bonded structurally?',
        answer:
          'A leaking crack is sealed with a resin that reacts with water. Structural bonding with epoxy needs a dry crack that no longer moves. Which of the two a crack needs follows from the assessment.',
      },
      {
        question: 'Can an injected crack open again?',
        answer:
          'If the cause of the crack is still present, a new crack can form beside the injected one. That is why the cause is assessed first, and why flexible resins are used where some movement remains.',
      },
    ],
    related: [
      { service: 'concrete-investigation', text: 'Finding out why the concrete cracks before it is injected.' },
      { service: 'waterproofing', text: 'Protecting basements and structures against water ingress.' },
      { service: 'joint-sealing', text: 'Sealing joints that are designed to move.' },
      { service: 'quality-control', text: 'A documented check of the completed injection work.' },
    ],
  },

  grouting: {
    titleMuted: 'for full, even support.',
    hero: {
      image: photos.areaSteel,
      placeholder: areaSteelPlaceholder,
      alt: 'Steel frame of a building under construction against a blue sky',
      position: '40% 50%',
      positionWide: '50% 45%',
    },
    signs: {
      lead: 'These are the situations that usually call for grouting.',
      items: [
        {
          title: 'New machines or steel columns',
          text: 'Machine frames, column base plates or bearings that need full, even support on the concrete.',
        },
        {
          title: 'Worn or cracked grout',
          text: 'Grout under existing equipment that has cracked, crumbled or come loose.',
        },
        {
          title: 'Vibration or movement',
          text: 'Equipment that vibrates or shifts because its support is no longer even.',
        },
        {
          title: 'Pockets and recesses',
          text: 'Anchor bolt pockets and recesses in concrete that have to be filled solid.',
        },
      ],
    },
    background: {
      eyebrow: 'What grout does',
      title: 'Full contact',
      titleMuted: 'between steel and concrete.',
      lead: 'A base plate or machine frame never sits perfectly flat on concrete. Grout fills the gap, so the load is carried over the whole surface.',
      items: [
        {
          title: 'Non-shrink',
          text: 'Ordinary mortar shrinks as it hardens and leaves a gap under the plate. Non-shrink grout keeps full contact, so the load does not end up on a few points.',
        },
        {
          title: 'Flowable',
          text: 'The grout is fluid enough to flow under the plate from one side and fill the space, pushing the air out ahead of it.',
        },
        {
          title: 'Suited to the conditions',
          text: 'Cement-based or epoxy grout is chosen for the load, the size of the gap and the conditions, such as vibration, temperature or chemicals.',
        },
      ],
    },
    steps: {
      lead: 'The usual order of work. The grout and the formwork follow from the element and the gap to be filled.',
      items: [
        'Removing worn or cracked grout where needed, then cleaning the substrate and preparing it for the chosen grout.',
        'Setting tight formwork around the base plate, with room to pour from one side.',
        'Mixing the non-shrink grout and pouring it from one side, so that no air is trapped.',
        'Curing the grout and removing the formwork once it has hardened.',
      ],
    },
    faq: [
      {
        question: 'Why not use ordinary mortar?',
        answer:
          'Ordinary mortar shrinks as it hardens and cannot flow under a plate without leaving voids. A gap under the plate concentrates the load on a few points. Non-shrink grout keeps full contact.',
      },
      {
        question: 'Can the grout under existing equipment be replaced?',
        answer:
          'In many cases it can. How the equipment is supported while the old grout is removed and the new grout hardens depends on the machine, and is agreed during the preparation.',
      },
    ],
    related: [
      { service: 'steel-structures', text: 'Steel columns and frames whose base plates are grouted.' },
      { service: 'assembly-work', text: 'Setting steel and building elements in place before they are grouted.' },
      { service: 'concrete-drilling-sawing', text: 'Drilling anchor holes and cutting recesses in concrete.' },
      { service: 'coatings', text: 'Protecting the concrete around machine bases against oil and chemicals.' },
    ],
  },
};
