import { useLocation } from 'react-router-dom';
import { az, type Messages } from './locales/az';
import { ru } from './locales/ru';
import { getLocaleFromPath, getPageKey, pageRoutes, type Locale } from './routing';

export type { Locale, PageKey } from './routing';
export type { Messages } from './locales/az';
export {
  defaultLocale,
  getAbsoluteRouteUrl,
  getLocaleFromPath,
  getLocaleSwitchPath,
  getPageKey,
  locales,
  normalizePathname,
  pageKeys,
  pageRoutes,
} from './routing';

const catalogs: Record<Locale, Messages> = { az, ru };

export function getMessages(locale: Locale): Messages {
  return catalogs[locale];
}

export function formatMessage(
  template: string,
  values: Readonly<Record<string, string | number>>,
): string {
  return template.replace(/\{(\w+)\}/g, (placeholder, key: string) =>
    Object.prototype.hasOwnProperty.call(values, key) ? String(values[key]) : placeholder,
  );
}

/** Cari dil URL-dən müəyyən edilir; bütün komponentlər eyni mətn kataloqunu oxuyur. */
export function useI18n() {
  const { pathname } = useLocation();
  const locale = getLocaleFromPath(pathname);
  return {
    locale,
    t: catalogs[locale],
    path: pageRoutes[locale],
    page: getPageKey(pathname, locale),
  };
}
