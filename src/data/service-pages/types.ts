/** Shapes of the service page content (see index.ts for how a page is put together). */
import type { ImageMetadata } from 'astro';

export interface InfoItem {
  title: string;
  text: string;
  /** Optional photo (decorative) as the full background of the card; the text moves to the bottom, on a dark gradient. */
  image?: ImageMetadata;
  /** CSS object-position of that photo. */
  position?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ServicePageData {
  /** Second, muted line of the H1, under the service name. */
  titleMuted: string;
  hero: {
    image: ImageMetadata;
    /** Data URL of a tiny blurred copy of the photo (photos.ts), shown on the first paint. */
    placeholder: string;
    alt: string;
    position: string;
    positionWide: string;
    /** Extra darkening at the top on narrow screens, for a photo with a bright sky. */
    brightTop?: boolean;
  };
  /** "Do you recognise one of these?": what a client sees or faces before calling. */
  signs: { lead: string; items: InfoItem[] };
  /** Why the problem arises or what the service involves. */
  background: { eyebrow: string; title: string; titleMuted: string; lead: string; items: InfoItem[] };
  /** The main steps of the work, in order. */
  steps: { lead: string; items: string[] };
  /** Questions specific to this service; the common questions (index.ts) follow after them. */
  faq: FaqItem[];
  /** Services from other areas that are often part of the same project, by service slug. */
  related: { service: string; text: string }[];
}
