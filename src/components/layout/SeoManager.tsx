import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { seoImage, siteConfig } from '../../config/site';
import seoEntries from '../../data/seo.json';
import { getMessages } from '../../i18n';
import { getAbsoluteRouteUrl, normalizePathname } from '../../i18n/routing';
import type { SeoEntry } from '../../types';

const seoRoutes = seoEntries as SeoEntry[];
const OG_LOCALES = { az: 'az_AZ', ru: 'ru_RU' } as const;

function setMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function setLink(rel: string, href: string): HTMLLinkElement {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement('link');
    element.rel = rel;
    document.head.appendChild(element);
  }
  element.href = href;
  return element;
}

function setAlternateLinks(page: SeoEntry['page'] | null): void {
  document.head
    .querySelectorAll<HTMLLinkElement>('link[data-seo-alternate]')
    .forEach((element) => element.remove());
  if (!page) return;

  const entries = seoRoutes.filter((entry) => entry.page === page);
  for (const entry of entries) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = entry.locale;
    link.href = getAbsoluteRouteUrl(siteConfig.siteUrl, entry.path);
    link.dataset.seoAlternate = 'true';
    document.head.appendChild(link);
  }
  const defaultEntry = entries.find((entry) => entry.locale === 'az');
  if (defaultEntry) {
    const link = document.createElement('link');
    link.rel = 'alternate';
    link.hreflang = 'x-default';
    link.href = getAbsoluteRouteUrl(siteConfig.siteUrl, defaultEntry.path);
    link.dataset.seoAlternate = 'true';
    document.head.appendChild(link);
  }
}

function updateStructuredData(locale: SeoEntry['locale'], brandName: string): void {
  const script = document.head.querySelector<HTMLScriptElement>(
    'script[type="application/ld+json"]',
  );
  if (!script) return;
  try {
    const data = JSON.parse(script.textContent ?? '{}') as Record<string, unknown>;
    data.name = brandName;
    data.knowsLanguage = locale;
    data.inLanguage = locale;
    script.textContent = JSON.stringify(data);
  } catch {
    // Statik JSON-LD zədələnibsə, səhifənin meta məlumatları yenə də yenilənir.
  }
}

/** Route və dil dəyişdikcə unikal title, description, canonical, hreflang və Open Graph məlumatlarını yeniləyir. */
export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = normalizePathname(pathname);
    const route = seoRoutes.find((entry) => entry.path === path);
    const locale = route?.locale ?? (path === '/ru' || path.startsWith('/ru/') ? 'ru' : 'az');
    const messages = getMessages(locale);
    const title = route?.title ?? messages.seo.notFoundTitle;
    const description = route?.description ?? messages.seo.notFoundDescription;
    const brandName = messages.common.brandName;
    const url = getAbsoluteRouteUrl(siteConfig.siteUrl, path);
    const image = `${siteConfig.siteUrl}${seoImage}`;

    document.title = title;
    document.documentElement.lang = locale;
    setMeta('name', 'description', description);
    setMeta('name', 'robots', route ? 'index,follow' : 'noindex,follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', brandName);
    setMeta('property', 'og:locale', OG_LOCALES[locale]);
    setMeta('property', 'og:locale:alternate', OG_LOCALES[locale === 'ru' ? 'az' : 'ru']);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);

    setLink('canonical', url).removeAttribute('hreflang');
    setAlternateLinks(route?.page ?? null);
    updateStructuredData(locale, brandName);
  }, [pathname]);

  return null;
}
