export const site = {
  name: 'DD Contracting',
  title: 'DD Contracting — Concrete repair, strengthening, protection and quality control',
  description:
    'DD Contracting is a specialist construction contractor working across Europe: concrete repair and strengthening, floors and coatings, roofs, facades and waterproofing, drilling and sawing, steelwork, groundwork, and research and independent quality control.',
  lang: 'en-GB',
  ogLocale: 'en_GB',
  /**
   * TODO: add DD Contracting's confirmed contact details.
   * Deliberately empty: no details are invented or copied from elsewhere.
   */
  contact: {
    phone: null as string | null,
    email: null as string | null,
    address: null as string | null,
    vat: null as string | null,
  },
};

/* ---------- Site map ----------
 * Every internal link goes through path(), so the base path of the GitHub Pages preview
 * ("/dd-contracting/") is applied in one place. Locally the base is "/".
 * Structure: the services overview lists the seven service areas as sections; every service has its
 * own page (/services/<service>/). Pages are built one at a time; links to pages that do not exist
 * yet lead to a 404 until then.
 */
const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Internal URL with the site's base path: path('services/') → "/services/" or "/dd-contracting/services/". */
export const path = (to = '') => `${base}${to.replace(/^\//, '')}`;

export const routes = {
  home: path(),
  services: path('services/'),
  about: path('about/'),
  contact: path('contact/'),
};

/** A service area: its section on the services overview, e.g. /services/#floors-coatings. */
export const areaUrl = (area: string) => `${routes.services}#${area}`;

/** The page of a single service, e.g. /services/concrete-repair/. Service slugs are unique site-wide. */
export const serviceUrl = (service: string) => path(`services/${service}/`);

/** True on the homepage, where "Contact" can jump to the form further down the same page. */
export const isHome = (pathname: string) => pathname.replace(/\/?$/, '/') === routes.home;

export interface NavItem {
  label: string;
  href: string;
}

export const mainNav: NavItem[] = [
  { label: 'Services', href: routes.services },
  { label: 'About us', href: routes.about },
  { label: 'Contact', href: routes.contact },
];

/**
 * The main call to action on every page. On a page that ends with the contact form (the homepage, and
 * pages that pass formOnPage to BaseLayout) it jumps to that form instead.
 */
export const primaryCta: NavItem = { label: 'Discuss your project', href: routes.contact };

/** Anchor of the contact form section (components/home/Contact.astro) on the pages that include it. */
export const formAnchor = '#contact';
