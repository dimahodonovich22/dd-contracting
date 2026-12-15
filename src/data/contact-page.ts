/**
 * Copy of the contact page (/contact/), in page order:
 * low page header → form, with what happens next and what to send beside it → questions people have
 * before they get in touch. The list of what to send comes from home.ts, so it reads the same everywhere.
 *
 * Contact details (site.contact) appear beside the form as soon as they are filled in.
 * No response time is mentioned until DD Contracting confirms one.
 */
import { photos, approachInspectionPlaceholder } from './photos';
import { contact } from './home';
import { commonQuestions } from './service-pages';
import type { FaqItem } from './service-pages';
import { pageTitle, checkMeta } from './site';

const notSure: FaqItem = {
  question: "What if I don't know which service I need?",
  answer:
    'Choose "I\'m not sure yet" in the form and describe what you see. We work out together which service fits, or whether an investigation should come first.',
};

export const contactPage = {
  meta: checkMeta({
    title: pageTitle('Contact: discuss your project'),
    description:
      'Send us a photo and a short description of the damage or the work you need. We discuss it with you and agree whether a site visit is needed.',
  }),
  hero: {
    eyebrow: 'Contact',
    title: 'Discuss your project',
    titleMuted: 'with a specialist contractor.',
    lead: "Send us a photo and a short description, or just your question. You don't need to know the technical term.",
    image: photos.approachInspection,
    placeholder: approachInspectionPlaceholder,
    alt: 'Two inspectors in hard hats looking at a cracked concrete column in a car park, one holding a tablet',
    position: '50% 35%',
    positionWide: '50% 18%',
    brightTop: true,
  },
  next: {
    title: 'What happens next',
    steps: [
      {
        title: 'We read your request',
        text: 'We look at what you describe and at the photos or plans you send.',
      },
      {
        title: 'We get back to you',
        text: 'By phone or email, to discuss it and to ask what is still unclear.',
      },
      {
        title: 'We agree the next step',
        text: 'If a site visit is needed, we plan it with you. After that, you receive a technical proposal with a quotation.',
      },
    ],
  },
  checklist: { title: contact.checklistTitle, items: contact.checklist },
  /** Only shown once site.contact is filled in. */
  direct: { title: 'Rather call or email?' },
  faq: [notSure, commonQuestions.cost, commonQuestions.inUse, commonQuestions.where],
};
