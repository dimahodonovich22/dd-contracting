/**
 * Service pages of the area "Concrete repair & strengthening": concrete repair, externally bonded
 * reinforcement, injection work and grouting.
 *
 * Header photos: concrete repair has a photo supplied by the client. The other three use the closest
 * photos already on the site until DD Contracting supplies photos of its own work for these services:
 * the stock viaduct photo, the stock photo of a crack with rust streaks (also a "typical signs" card on
 * the concrete repair page) and the stock steel frame (also the Steel & installation card). Their "typical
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
    meta: {
      title: 'Concrete repair: spalling, rust and cracks',
      description:
        'Spalling concrete, rusty reinforcement or cracks? We find the cause, treat the steel and rebuild the concrete. For projects across Europe.',
    },
    titleMuted: 'for balconies and car parks.',
    lead: 'We find out why the concrete is failing. Then we remove what is damaged, treat the reinforcement and rebuild the original shape.',
    cta: 'Discuss your concrete repair',
    hero: {
      image: photos.workerColumnRepair,
      placeholder: workerColumnRepairPlaceholder,
      alt: 'Worker applying repair mortar to a damaged concrete column with exposed reinforcement in a large concrete hall',
      position: '86% 50%',
      positionWide: '90% 50%',
    },
    signs: {
      kind: 'signs',
      lead: 'If you see one of these, have the concrete looked at before the damage spreads.',
      items: [
        {
          title: 'Spalling concrete',
          text: 'Pieces come loose from balconies, facades, columns or car park decks, and can fall.',
          image: photos.signSpallingConcrete,
          position: '45% 50%',
        },
        {
          title: 'Exposed reinforcement',
          text: 'Rusty bars show where the concrete cover has fallen away.',
          image: photos.signExposedReinforcement,
          position: '65% 50%',
        },
        {
          title: 'Rust stains and cracks',
          text: 'Brown streaks, or cracks that follow the line of the steel inside.',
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
      title: 'Why concrete fails,',
      titleMuted: 'and why a patch is not enough.',
      lead: 'Most concrete damage starts at the steel inside, long before you see anything on the surface.',
      items: [
        {
          title: 'The steel starts to rust',
          text: 'Concrete protects its reinforcement chemically. Carbonation, de-icing salts and sea air slowly remove that protection, and the steel begins to corrode.',
        },
        {
          title: 'Rust pushes the concrete off',
          text: 'Rust takes up more space than steel. The pressure cracks the concrete and pushes off the cover. More water gets in, and the damage speeds up.',
        },
        {
          title: 'A patch hides it for a while',
          text: 'Filling the hole leaves the rust and the contaminated concrete in place. That is why we deal with the cause before we rebuild the surface.',
        },
      ],
    },
    steps: {
      lead: 'We start with the cause and finish with protection.',
      items: [
        'We assess the damage. If the cause is unclear, we measure carbonation depth, chloride content and concrete cover.',
        'We remove the damaged and contaminated concrete, down to sound material.',
        'We clean the exposed reinforcement and protect it against further corrosion.',
        'We rebuild the original shape with a repair mortar that suits the element and its exposure.',
        'Where it helps, we add a coating or impregnation that slows down future damage.',
      ],
    },
    audiences: {
      owners: 'You know what caused the damage, what we repaired and how. We hand it over with the documentation.',
      contractors: 'You can hand us the concrete repair as a separate package within your project.',
      industry: 'We phase the repair of car parks, halls and public buildings, so that as much as possible stays open.',
    },
    faq: [
      {
        question: 'Do you investigate the cause before you repair?',
        answer:
          'Yes, whenever the cause is not clear. Measurements tell us why the concrete is deteriorating and how far the damage has gone. Without that, you risk paying for the same repair twice.',
      },
      {
        question: 'Is a cosmetic repair enough?',
        answer:
          'Usually not when the reinforcement is rusting: the damage comes back. If the steel is still protected, a lighter repair can be enough. We tell you which of the two applies after we have seen it.',
      },
    ],
    related: [
      { service: 'concrete-investigation', text: 'Find out why the concrete is failing before you decide on a repair.' },
      { service: 'coatings', text: 'Protect the repaired concrete against moisture, wear and chemicals.' },
      { service: 'waterproofing', text: 'Keep water away from the structure once it is repaired.' },
      { service: 'quality-control', text: 'Have the finished repair checked and documented.' },
    ],
  },

  'externally-bonded-reinforcement': {
    meta: {
      title: 'Concrete strengthening with carbon fibre',
      description:
        'Higher loads, a new opening or weakened steel? We strengthen existing concrete with bonded carbon or aramid fibre, or with steel plates.',
    },
    titleMuted: 'for more load-bearing capacity.',
    lead: 'We strengthen existing beams, slabs, columns and walls from the outside, with bonded carbon or aramid fibre or with steel plates.',
    cta: 'Discuss your strengthening project',
    hero: {
      image: photos.workConcreteStructures,
      placeholder: workConcreteStructuresPlaceholder,
      alt: 'Underside of a concrete viaduct with its beams and a row of columns',
      position: '50% 50%',
      positionWide: '50% 30%',
    },
    signs: {
      kind: 'situations',
      lead: 'The structure can stay, but it has to carry more than it does now.',
      items: [
        {
          title: 'Higher loads',
          text: 'Heavier machinery, storage or traffic than the structure was designed for.',
        },
        {
          title: 'A new opening',
          text: 'A gap in a slab or wall that cuts through the reinforcement around it.',
        },
        {
          title: 'Weakened reinforcement',
          text: 'Corrosion has eaten into the steel, or an investigation shows there is too little of it.',
        },
        {
          title: 'Sagging or cracking',
          text: 'Beams or slabs that bend or crack more than they should. Have these checked first.',
        },
      ],
    },
    background: {
      eyebrow: 'The method',
      title: 'Extra strength,',
      titleMuted: 'without rebuilding.',
      lead: 'Strips, fabrics or plates are glued to the outside of the element and share the load with the steel inside.',
      items: [
        {
          title: 'Carbon or aramid fibre',
          text: 'Very strong in tension, light and thin. It adds hardly any weight or height to the structure.',
        },
        {
          title: 'Steel plates',
          text: 'The traditional alternative. The design and the conditions on site show which of the two suits your structure.',
        },
        {
          title: 'Sound concrete first',
          text: 'The glue is only as strong as the surface behind it. We repair weak or damaged concrete before we bond anything to it.',
        },
      ],
    },
    steps: {
      lead: 'From the calculation to a finished surface.',
      items: [
        'We look at the element and the loads it has to carry. A structural calculation shows how much strengthening is needed, and where.',
        'We prepare the surface: weak layers and coatings come off, defects are repaired and the concrete is levelled.',
        'We bond the fibre strips, the fabrics or the steel plates with a structural adhesive.',
        'We check the bond and finish the surface, for example with a protective coating.',
      ],
    },
    audiences: {
      owners: 'Your building can take on a new use without replacing the load-bearing structure.',
      contractors: 'We strengthen the concrete around a new opening or under a new load, to the design for your project.',
      industry: 'A floor or beam can be prepared for a heavier machine while the structure stays in place.',
    },
    faq: [
      {
        question: 'Do I always need a structural calculation?',
        answer:
          'Yes. The calculation shows how much strengthening the element needs and where it has to go. We carry out the work to that design.',
      },
      {
        question: 'Can you strengthen damaged concrete?',
        answer:
          'Yes, but we repair it first. The strengthening is glued to the surface, so the concrete behind it has to be sound.',
      },
      {
        question: 'Will I see the strengthening afterwards?',
        answer:
          'It sits on the outside of the element, so you can see it unless it is covered. We can finish it with a coating where appearance or protection asks for it.',
      },
    ],
    related: [
      { service: 'concrete-investigation', text: 'Find out what the existing structure can still carry.' },
      { service: 'concrete-drilling-sawing', text: 'Make the new opening that the strengthening compensates for.' },
      { service: 'coatings', text: 'Finish and protect the strengthened element.' },
      { service: 'steel-structures', text: 'Add a steel beam or frame when bonding alone is not enough.' },
    ],
  },

  'injection-work': {
    meta: {
      title: 'Concrete crack injection and leak sealing',
      description:
        'Cracks, leaks or voids in concrete? We inject epoxy to bond cracks and flexible resins to stop water, after finding out why the crack is there.',
    },
    titleMuted: 'for cracks, leaks and voids.',
    lead: 'We inject resin into cracks and voids, to make concrete carry load again or to stop water coming through.',
    cta: 'Discuss your crack or leak',
    hero: {
      image: photos.signRustStainsCracks,
      placeholder: signRustStainsCracksPlaceholder,
      alt: 'Crack running down a light concrete wall, with rust-coloured streaks beside it',
      position: '50% 50%',
      positionWide: '50% 40%',
    },
    signs: {
      kind: 'signs',
      lead: 'A crack does not always need injecting. These are the ones to have checked.',
      items: [
        {
          title: 'Cracks in load-bearing parts',
          text: 'Cracks in beams, columns, walls or slabs that have to carry weight.',
        },
        {
          title: 'Water through a crack',
          text: 'Water seeping through cracks or construction joints in a basement, tank or tunnel.',
        },
        {
          title: 'Damp and white deposits',
          text: 'Wet patches or white lines along a crack. Water is finding its way through.',
        },
        {
          title: 'Hollow or porous concrete',
          text: 'Voids, honeycombing, or empty space behind a wall.',
        },
      ],
    },
    background: {
      eyebrow: 'The resin',
      title: 'Bond it or seal it:',
      titleMuted: 'that decides the resin.',
      lead: 'Before we inject, we ask one question: does this crack have to carry load, or keep water out?',
      items: [
        {
          title: 'Epoxy bonds',
          text: 'In a dry crack that no longer moves, epoxy joins both sides again, so the element can carry load across it.',
        },
        {
          title: 'PU and acrylate seal',
          text: 'Polyurethane foams when it meets water and stops the leak. Acrylate sets to a soft gel that keeps fine cracks and joints watertight.',
        },
        {
          title: 'Why is it there?',
          text: 'A crack is a symptom. If it is still moving, or the cause is still there, a hard resin will not hold. We look at that first.',
        },
      ],
    },
    steps: {
      lead: 'We fill the crack over its full depth, where you cannot see it.',
      items: [
        'We map the cracks or leaks and choose the resin: epoxy to bond, polyurethane or acrylate to seal.',
        'We set injection points along the crack and, where needed, close its surface.',
        'We inject the resin under controlled pressure until the crack or void is full.',
        'We remove the injection points and finish the surface.',
      ],
    },
    audiences: {
      owners: 'A leaking basement or a cracked wall can often be treated from the inside, without digging it out.',
      contractors: 'We seal leaking construction joints and cracks, so that the next trade can start on a dry surface.',
      industry: 'We work from small drill holes, so tanks, tunnels and technical rooms need little opening up.',
    },
    faq: [
      {
        question: 'Can you make a leaking crack strong again?',
        answer:
          'Not while water is running through it. We stop the leak first with a resin that works in wet conditions. Bonding with epoxy needs a dry crack that no longer moves.',
      },
      {
        question: 'Can an injected crack open again?',
        answer:
          'If the cause is still there, a new crack can form next to the old one. That is why we look at the cause first, and use a flexible resin where the concrete still moves.',
      },
    ],
    related: [
      { service: 'concrete-investigation', text: 'Find out why the concrete cracks before you have it injected.' },
      { service: 'waterproofing', text: 'Keep groundwater and damp out of the whole basement.' },
      { service: 'joint-sealing', text: 'Seal the joints that are meant to move.' },
      { service: 'quality-control', text: 'Have the injected cracks checked afterwards.' },
    ],
  },

  grouting: {
    meta: {
      title: 'Grouting for machines and column bases',
      description:
        'We fill the gap under machines, column bases and bearings with non-shrink grout, so the load rests on the whole surface and not on a few points.',
    },
    titleMuted: 'for full, even support.',
    lead: 'We fill the gap under machines, column bases and bearings, so the load rests on the whole surface and not on a few points.',
    cta: 'Discuss your grouting work',
    hero: {
      image: photos.areaSteel,
      placeholder: areaSteelPlaceholder,
      alt: 'Steel frame of a building under construction against a blue sky',
      position: '40% 50%',
      positionWide: '50% 45%',
    },
    signs: {
      kind: 'situations',
      lead: 'Anything heavy that stands on concrete needs to stand on all of it.',
      items: [
        {
          title: 'A new machine or column',
          text: 'Machine frames, base plates or bearings that have to be set level and supported.',
        },
        {
          title: 'Cracked old grout',
          text: 'Grout under existing equipment that has cracked, crumbled or come loose.',
        },
        {
          title: 'Vibration or movement',
          text: 'Equipment that shakes or shifts because it no longer rests evenly.',
        },
        {
          title: 'Pockets and recesses',
          text: 'Holes for anchor bolts, or recesses that have to be filled solid.',
        },
      ],
    },
    background: {
      eyebrow: 'What grout does',
      title: 'No gap left',
      titleMuted: 'between steel and concrete.',
      lead: 'A steel plate never sits perfectly flat on concrete. Without grout, a few high points carry everything.',
      items: [
        {
          title: 'It does not shrink',
          text: 'Ordinary mortar shrinks as it hardens and leaves a gap under the plate. Non-shrink grout stays in contact.',
        },
        {
          title: 'It flows',
          text: 'We pour from one side. The grout runs under the plate and pushes the air out ahead of it.',
        },
        {
          title: 'It suits the conditions',
          text: 'Cement-based or epoxy: we choose for the load, the size of the gap, and vibration, heat or chemicals.',
        },
      ],
    },
    steps: {
      lead: 'Careful preparation, then one continuous pour.',
      items: [
        'We remove old grout where needed, clean the concrete and prepare it for the new grout.',
        'We build tight formwork around the base plate, with room to pour from one side.',
        'We mix the grout and pour it in one go, so that no air is trapped.',
        'We let it cure, remove the formwork and check the edges.',
      ],
    },
    audiences: {
      owners: 'Columns and bearings get the support they were designed for, also when you renew old grout.',
      contractors: 'We grout the base plates after your steel has been set and aligned.',
      industry: 'We agree with you when a machine can stand still, and plan the pour and the curing around it.',
    },
    faq: [
      {
        question: 'Why not use ordinary mortar?',
        answer:
          'It shrinks as it hardens and does not flow under a plate without leaving holes. The load then rests on a few points, and that is where the trouble starts.',
      },
      {
        question: 'Can you replace the grout under a machine that is already there?',
        answer:
          'In many cases, yes. The machine has to be supported while the old grout comes out and the new grout hardens. How we do that depends on the machine, and we agree it with you beforehand.',
      },
    ],
    related: [
      { service: 'steel-structures', text: 'The steel columns and frames that stand on the grout.' },
      { service: 'installation-work', text: 'Have the steel set and aligned before it is grouted.' },
      { service: 'concrete-drilling-sawing', text: 'Drill the holes for the anchors.' },
      { service: 'coatings', text: 'Protect the concrete around machines against oil and chemicals.' },
    ],
  },
};
