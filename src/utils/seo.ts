export type SeoPageKey =
  | 'home'
  | 'about'
  | 'services'
  | 'work'
  | 'process'
  | 'privacy'
  | 'terms'
  | 'cookie';

export interface PageMetadata {
  title: string;
  description: string;
  path: string;
}

export const SITE_NAME = 'PixelCraft | Creative Studio';
export const DEFAULT_DESCRIPTION =
  'PixelCraft | Creative Studio crafts custom websites, distinctive brand identities, and high-performance digital experiences. Explore our work and start your project.';

const PAGE_METADATA: Record<SeoPageKey, PageMetadata> = {
  home: {
    title: 'PixelCraft | Creative Studio',
    description: DEFAULT_DESCRIPTION,
    path: '/',
  },
  about: {
    title: 'About | PixelCraft Creative Studio',
    description:
      'Discover PixelCraft Creative Studio — a boutique design and web engineering collective crafting bespoke digital platforms and enduring brand systems.',
    path: '/about',
  },
  services: {
    title: 'Services | PixelCraft Creative Studio',
    description:
      'Explore PixelCraft services including custom website development, UI/UX design, brand identity, logo design, and digital creative engineering.',
    path: '/services',
  },
  work: {
    title: 'Web Development Work | PixelCraft Creative Studio',
    description:
      'Browse completed web development case studies and client launches engineered by PixelCraft Creative Studio.',
    path: '/work',
  },
  process: {
    title: 'Process | PixelCraft Creative Studio',
    description:
      'Learn how PixelCraft delivers digital products across Discovery, Strategy, System Design, and Execution.',
    path: '/process',
  },
  privacy: {
    title: 'Privacy Policy | PixelCraft Creative Studio',
    description: 'Read how PixelCraft Creative Studio collects, uses, and protects your contact information.',
    path: '/privacy',
  },
  terms: {
    title: 'Terms of Service | PixelCraft Creative Studio',
    description: 'Review the Terms of Service for engaging PixelCraft Creative Studio on design and web development projects.',
    path: '/terms',
  },
  cookie: {
    title: 'Cookie Policy | PixelCraft Creative Studio',
    description: 'Understand how PixelCraft Creative Studio uses essential browser technologies across the site.',
    path: '/cookie',
  },
};

export function getPageMetadata(page: SeoPageKey): PageMetadata {
  return PAGE_METADATA[page] ?? PAGE_METADATA.home;
}

export function buildCanonicalUrl(origin: string, path: string): string {
  const normalizedOrigin = origin.replace(/\/+$/, '');
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${normalizedOrigin}${normalizedPath}`;
}

export function syncDocumentSeo(page: SeoPageKey): void {
  if (typeof document === 'undefined' || typeof window === 'undefined') return;

  const meta = getPageMetadata(page);
  document.title = meta.title;

  const canonicalUrl = buildCanonicalUrl(window.location.origin, meta.path);

  const setMeta = (selector: string, attr: 'name' | 'property', key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(selector);
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attr, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', meta.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', meta.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', meta.description);
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', meta.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', meta.description);

  let canonicalEl = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!canonicalEl) {
    canonicalEl = document.createElement('link');
    canonicalEl.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalEl);
  }
  canonicalEl.setAttribute('href', canonicalUrl);
}
