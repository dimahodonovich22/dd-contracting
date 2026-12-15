/**
 * DD Contracting — interactions for the site.
 * All content is reachable without JavaScript; this script only adds comfort.
 */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const scrollBehavior = (): ScrollBehavior => (reduceMotion.matches ? 'auto' : 'smooth');

/* ---------- Slide-out menu (mobile and tablet) ---------- */
function initMenu() {
  const menu = document.querySelector<HTMLElement>('[data-menu]');
  const panel = menu?.querySelector<HTMLElement>('[data-menu-panel]');
  const openBtn = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  if (!menu || !panel || !openBtn) return;

  let lastFocus: HTMLElement | null = null;
  let hideTimer = 0;
  const focusables = () =>
    Array.from(panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')).filter(
      (el) => el.offsetParent !== null,
    );

  const open = () => {
    window.clearTimeout(hideTimer);
    lastFocus = document.activeElement as HTMLElement | null;
    menu.hidden = false;
    document.documentElement.style.overflow = 'hidden';
    openBtn.setAttribute('aria-expanded', 'true');
    requestAnimationFrame(() => {
      menu.classList.add('is-open');
      focusables()[0]?.focus({ preventScroll: true });
    });
  };

  const close = (restoreFocus = true) => {
    if (menu.hidden) return;
    menu.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = '';
    const finish = () => {
      menu.hidden = true;
    };
    if (reduceMotion.matches) finish();
    else hideTimer = window.setTimeout(finish, 450);
    if (restoreFocus) lastFocus?.focus({ preventScroll: true });
  };

  openBtn.addEventListener('click', open);
  menu.querySelectorAll('[data-menu-close]').forEach((el) => el.addEventListener('click', () => close()));
  menu.querySelectorAll('[data-menu-link]').forEach((el) => el.addEventListener('click', () => close(false)));

  document.addEventListener('keydown', (e) => {
    if (menu.hidden) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab') {
      const items = focusables();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  window.matchMedia('(min-width: 64rem)').addEventListener('change', (e) => {
    if (e.matches) close(false);
  });
}

/* ---------- Dropdown in the main navigation (desktop) ----------
 * "Services" stays a normal link to the overview page; the chevron next to it opens the list of
 * service areas. With a mouse the list also opens on hover. Escape, clicking elsewhere or moving
 * focus out of it closes it again.
 */
function initNavMenus() {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');

  document.querySelectorAll<HTMLElement>('[data-nav-menu]').forEach((item) => {
    const toggle = item.querySelector<HTMLButtonElement>('[data-nav-toggle]');
    if (!toggle) return;
    let closeTimer = 0;

    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';
    const set = (open: boolean) => {
      window.clearTimeout(closeTimer);
      item.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', () => set(!isOpen()));

    item.addEventListener('pointerenter', (e) => {
      if (e.pointerType === 'mouse' && finePointer.matches) set(true);
    });
    item.addEventListener('pointerleave', (e) => {
      if (e.pointerType === 'mouse' && finePointer.matches) closeTimer = window.setTimeout(() => set(false), 200);
    });

    item.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen()) {
        set(false);
        toggle.focus();
      }
    });
    item.addEventListener('focusout', (e) => {
      if (!item.contains(e.relatedTarget as Node | null)) set(false);
    });
    document.addEventListener('click', (e) => {
      if (isOpen() && !item.contains(e.target as Node)) set(false);
    });
  });
}

/* ---------- Header: dark bar after scrolling ---------- */
function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-header]');
  if (!header) return;
  const update = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
  update();
  window.addEventListener('scroll', update, { passive: true });
}

/* ---------- Index of all services: grid on desktop (always open), accordion on mobile ----------
 * Used where components/home/AllServices.astro is on the page (planned: /services/).
 */
function initServicesIndex() {
  const panel = document.querySelector<HTMLElement>('[data-all-services]');
  if (!panel) return;
  const areas = Array.from(panel.querySelectorAll<HTMLDetailsElement>('[data-area]'));
  const desktop = window.matchMedia('(min-width: 64rem)');

  const applyMode = () => {
    areas.forEach((d) => {
      const summary = d.querySelector('summary');
      d.open = desktop.matches;
      if (desktop.matches) summary?.setAttribute('tabindex', '-1');
      else summary?.removeAttribute('tabindex');
    });
  };
  applyMode();
  desktop.addEventListener('change', applyMode);
  areas.forEach((d) =>
    d.addEventListener('toggle', () => {
      if (desktop.matches && !d.open) d.open = true;
    }),
  );

  // A link straight to one service area (for example a shared URL) opens it on mobile.
  const target = location.hash ? document.getElementById(location.hash.slice(1)) : null;
  if (target instanceof HTMLDetailsElement && panel.contains(target)) {
    target.open = true;
    requestAnimationFrame(() => target.scrollIntoView({ behavior: scrollBehavior() }));
  }
}

/* ---------- Reveal on scroll ----------
 * [data-reveal] gets .is-in once, when it comes into view (see styles/global.css).
 * Elements that come into view in the same batch get --i = 0, 1, 2 … in document order:
 * on desktop the cards in a row start one after another, on mobile each card starts at once.
 */
function initReveal() {
  const root = document.documentElement;
  document.querySelectorAll<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
    Array.from(group.children).forEach((child) => child.setAttribute('data-reveal', ''));
  });
  const items = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));

  const show = (el: HTMLElement, index: number) => {
    el.style.setProperty('--i', String(Math.min(index, 5)));
    el.classList.add('is-in');
  };

  if (!('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
    root.classList.add('reveal-ready');
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries
        .filter((e) => e.isIntersecting)
        .map((e) => e.target as HTMLElement)
        .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
        .forEach((el, i) => {
          show(el, i);
          io.unobserve(el);
        });
    },
    { rootMargin: '0px 0px -10% 0px', threshold: 0 },
  );
  items.forEach((el) => io.observe(el));
  root.classList.add('reveal-ready');
}

/* ---------- Header photo: "before" → "after" (once, on load) ----------
 * Homepage hero and inner page headers, one per page (components/BeforeAfter.astro).
 * A blurred copy of "before" is on screen straight away (it is part of the HTML), then the sharp photo.
 * Only then does [data-before-after] get .has-after and "after" starts loading; once it is in, a short
 * pause later .is-revealing moves "after" over "before".
 * Without JS, or once the safety net in <head> has removed .js, "after" is shown straight away.
 */
const HERO_START = 900; // ms after the page opens: the title is mostly in place by then
const HERO_MIN_BEFORE = 600; // the sharp "before" stays on screen at least this long before the transition

function imageReady(img: HTMLImageElement): Promise<void> {
  return new Promise<void>((resolve) => {
    img.addEventListener('load', () => resolve(), { once: true });
    img.addEventListener('error', () => resolve(), { once: true });
    // Already loaded (or failed)? Then right away. A lazy image that is not loading yet does not count.
    if (img.complete && (img.naturalWidth > 0 || img.loading !== 'lazy')) resolve();
  }).then(() => img.decode().catch(() => undefined));
}

function initHeroReveal() {
  const media = document.querySelector<HTMLElement>('[data-before-after]');
  const before = media?.querySelector<HTMLImageElement>('img[data-hero-before]');
  const after = media?.querySelector<HTMLImageElement>('img[data-hero-after]');
  if (!media || !before || !after || !document.documentElement.classList.contains('js')) return;

  // A background tab only counts from the moment it is actually looked at.
  let visibleAt = document.visibilityState === 'visible' ? 0 : -1;
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && visibleAt < 0) visibleAt = performance.now();
  });

  // If "before" was already on screen before this script started (cache, or the script came late),
  // the pause does not start again from now: only HERO_START applies.
  const beforeWasShown = before.complete && before.naturalWidth > 0;
  let beforeAt = 0;
  const schedule = () => {
    if (visibleAt < 0) {
      document.addEventListener('visibilitychange', schedule, { once: true });
      return;
    }
    const now = performance.now();
    const wait = Math.max(HERO_START - now, Math.max(beforeAt, visibleAt) + HERO_MIN_BEFORE - now, 0);
    window.setTimeout(() => media.classList.add('is-revealing'), wait);
  };

  imageReady(before)
    .then(() => {
      if (!beforeWasShown) beforeAt = performance.now();
      const afterReady = imageReady(after); // listen first…
      // …then let "after" load. Lazy loading alone is not enough: Chrome never loads an image that is
      // fully clipped away, so it is switched to eager explicitly.
      after.loading = 'eager';
      media.classList.add('has-after');
      return afterReady;
    })
    .then(schedule);
}

/* ---------- Sticky row of in-page links (components/PageNav.astro) ----------
 * /services/ (the seven areas) and the service area pages (their services).
 * Marks the target whose top has passed just below the row, keeps that link in view when the row
 * scrolls sideways, and fades the side of the row where more links are hidden.
 */
function initPageNav() {
  const nav = document.querySelector<HTMLElement>('[data-page-nav]');
  const list = nav?.querySelector<HTMLElement>('[data-page-nav-list]');
  if (!nav || !list) return;

  const links = Array.from(list.querySelectorAll<HTMLAnchorElement>('[data-page-nav-link]'));
  const areas = links
    .map((a) => document.getElementById(a.dataset.pageNavLink ?? ''))
    .filter((el): el is HTMLElement => el !== null);
  let current = '';

  const setCurrent = (slug: string) => {
    if (slug === current) return;
    current = slug;
    links.forEach((a) => {
      if (a.dataset.pageNavLink === slug) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    const active = links.find((a) => a.dataset.pageNavLink === slug);
    if (!active || list.scrollWidth <= list.clientWidth) return;
    // Centre the active link in the row.
    const a = active.getBoundingClientRect();
    const l = list.getBoundingClientRect();
    list.scrollBy({ left: a.left + a.width / 2 - (l.left + l.width / 2), behavior: scrollBehavior() });
  };

  const update = () => {
    const line = nav.getBoundingClientRect().bottom + 32;
    let slug = '';
    for (const el of areas) if (el.getBoundingClientRect().top <= line) slug = el.id;
    setCurrent(slug);
  };

  const edges = () => {
    const max = list.scrollWidth - list.clientWidth;
    list.classList.toggle('has-more-start', list.scrollLeft > 2);
    list.classList.toggle('has-more-end', list.scrollLeft < max - 2);
  };

  let ticking = false;
  window.addEventListener(
    'scroll',
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        update();
        ticking = false;
      });
    },
    { passive: true },
  );
  list.addEventListener('scroll', edges, { passive: true });
  window.addEventListener('resize', () => {
    edges();
    update();
  });
  edges();
  update();
}

/* ---------- Contact form (demo: validates, sends nothing) ---------- */
type Rule = (value: string, field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => string | null;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rules: Record<string, Rule> = {
  name: (v) => (v.trim().length < 2 ? 'Please enter your name.' : null),
  email: (v) => {
    if (!v.trim()) return 'Please enter your email address.';
    return EMAIL_RE.test(v.trim()) ? null : "This email address doesn't look right. Please check it.";
  },
  phone: (v) => {
    // Optional: only checked when something is filled in.
    if (!v.trim()) return null;
    const digits = v.replace(/\D/g, '');
    const allowed = /^[+\d\s().\/-]+$/.test(v.trim());
    return allowed && digits.length >= 9 && digits.length <= 15
      ? null
      : 'Please enter a valid phone number, including the country code.';
  },
  service: (v) => (v ? null : 'Choose a service, or "I\'m not sure yet".'),
  description: (v) => {
    if (!v.trim()) return 'Please tell us briefly what you see or what you need.';
    return v.trim().length < 20 ? 'Please add a little more detail (at least 20 characters).' : null;
  },
  files: (_v, field) => {
    const files = Array.from((field as HTMLInputElement).files ?? []);
    const wrong = files.find((f) => !f.type.startsWith('image/') && !/\.(pdf|heic|heif)$/i.test(f.name));
    return wrong ? `"${wrong.name}" is not an image or a PDF. Please choose another file.` : null;
  },
};

function initForm() {
  const form = document.querySelector<HTMLFormElement>('[data-contact-form]');
  if (!form) return;
  const status = form.querySelector<HTMLElement>('[data-form-status]');
  let attempted = false;

  const fields = Object.keys(rules)
    .map((name) => form.elements.namedItem(name))
    .filter((el): el is HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement => el instanceof HTMLElement);

  const validate = (field: HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement) => {
    const message = rules[field.name]?.(field.value, field) ?? null;
    const error = form.querySelector<HTMLElement>(`#${field.id}-error`);
    if (message) {
      field.setAttribute('aria-invalid', 'true');
      if (error) {
        error.textContent = message;
        error.hidden = false;
      }
    } else {
      field.removeAttribute('aria-invalid');
      if (error) {
        error.textContent = '';
        error.hidden = true;
      }
    }
    return !message;
  };

  fields.forEach((field) => {
    const evt = field instanceof HTMLSelectElement ? 'change' : 'input';
    field.addEventListener(evt, () => {
      // A wrong file is reported at once: the visitor has just chosen it.
      if (attempted || field.type === 'file' || field.getAttribute('aria-invalid') === 'true') validate(field);
      if (status) status.hidden = true;
    });
    field.addEventListener('blur', () => {
      if (attempted && field.value) validate(field);
    });
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    attempted = true;
    const invalid = fields.filter((f) => !validate(f));
    if (invalid.length) {
      if (status) status.hidden = true;
      invalid[0].focus();
      return;
    }
    // No sending service is connected yet: never show a success message.
    if (status) {
      const text = status.querySelector('p');
      if (text) {
        text.textContent =
          'Everything is filled in correctly. This is a demo: the form is not connected yet, so nothing has been sent.';
      }
      status.hidden = false;
    }
  });
}

initReveal();
initHeroReveal();
initMenu();
initNavMenus();
initHeader();
initServicesIndex();
initPageNav();
initForm();
