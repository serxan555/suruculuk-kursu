export const locales = ['az', 'ru'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'az';

export type PageKey =
  | 'home'
  | 'about'
  | 'programs'
  | 'instructors'
  | 'testimonials'
  | 'exam'
  | 'contact';

/**
 * Azərbaycan dili üçün mövcud ünvanlar qorunur, rus dili isə `/ru` prefiksi
 * və rusdilli slug-larla ayrıca ünvanlara sahibdir. Hər iki dil eyni səhifə
 * açarları vasitəsilə bir-birinə bağlanır (dil dəyişdiricisi, hreflang).
 */
export const pageRoutes: Record<Locale, Record<PageKey, string>> = {
  az: {
    home: '/',
    about: '/kurs-haqqinda',
    programs: '/telim-proqrami',
    instructors: '/telimciler',
    testimonials: '/reyler',
    exam: '/online-imtahan',
    contact: '/elaqe',
  },
  ru: {
    home: '/ru',
    about: '/ru/o-kurse',
    programs: '/ru/uchebnaya-programma',
    instructors: '/ru/instruktory',
    testimonials: '/ru/otzyvy',
    exam: '/ru/onlayn-ekzamen',
    contact: '/ru/kontakty',
  },
};

export const pageKeys: PageKey[] = [
  'home',
  'about',
  'programs',
  'instructors',
  'testimonials',
  'exam',
  'contact',
];

export function normalizePathname(pathname: string): string {
  const withoutTrailing = pathname.replace(/\/+$/, '');
  return withoutTrailing || '/';
}

export function getLocaleFromPath(pathname: string): Locale {
  const normalized = normalizePathname(pathname);
  return normalized === '/ru' || normalized.startsWith('/ru/') ? 'ru' : 'az';
}

export function getPageKey(pathname: string, locale = getLocaleFromPath(pathname)): PageKey | null {
  const normalized = normalizePathname(pathname);
  return pageKeys.find((key) => pageRoutes[locale][key] === normalized) ?? null;
}

/**
 * Dil dəyişdiricisi üçün qarşılıqlı ünvanı qaytarır: eyni səhifə, eyni
 * axtarış parametrləri və anchor. Naməlum ünvanlardan seçilmiş dilin ana
 * səhifəsinə yönləndirir.
 */
export function getLocaleSwitchPath(
  pathname: string,
  search: string,
  hash: string,
  targetLocale: Locale,
): string {
  const currentLocale = getLocaleFromPath(pathname);
  const page = getPageKey(pathname, currentLocale);
  const base = page ? pageRoutes[targetLocale][page] : pageRoutes[targetLocale].home;
  return `${base}${search}${hash}`;
}

export function getAbsoluteRouteUrl(siteUrl: string, routePath: string): string {
  return routePath === '/' ? `${siteUrl}/` : `${siteUrl}${routePath}`;
}
