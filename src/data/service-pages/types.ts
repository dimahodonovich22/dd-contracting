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
  /**
   * For search results. The title gets " | DD Contracting" behind it. The build fails when the full title
   * is longer than 60 characters or the description longer than 155, because search engines cut them off.
   */
  meta: { title: string; description: string };
  /** Second, muted line of the H1, under the service name. */
  titleMuted: string;
  /** Under the H1: what we do, for whom or why. Written as "we". */
  lead: string;
  /** Label of the main button in the header; it jumps to the contact form. */
  cta: string;
  hero: {
    image: ImageMetadata;
    /** Data URL of a tiny blurred copy of the photo (photos.ts), shown on the first paint. */
    placeholder: string;
    alt: string;
    position: string;
    positionWide: string;
    /** Extra darkening at the top on narrow screens, for a photo with a bright sky or lamps at the top. */
    brightTop?: boolean;
  };
  /**
   * What a client sees or faces before calling. "signs" are visible symptoms ("Do you recognise one of
   * these?"), "situations" are plans and needs ("Does this sound like your project?").
   */
  signs: { kind: 'signs' | 'situations'; lead: string; items: InfoItem[] };
  /** Why the problem arises or what the service involves. */
  background: { eyebrow: string; title: string; titleMuted: string; lead: string; items: InfoItem[] };
  /** The main steps of the work, in order. Full sentences, written as "we". */
  steps: { lead: string; items: string[] };
  /** What this service means for each client group; the names of the groups come from home.ts, in the same order. */
  audiences: { owners: string; contractors: string; industry: string };
  /** Questions specific to this service; the common questions (index.ts) follow after them. */
  faq: FaqItem[];
  /** Services from other areas that are often part of the same project, by service slug. */
  related: { service: string; text: string }[];
}
