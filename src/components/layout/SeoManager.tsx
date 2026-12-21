import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { seoImage, siteConfig } from '../../config/site';
import seoEntries from '../../data/seo.json';
import type { SeoEntry } from '../../types';

const seoRoutes = seoEntries as SeoEntry[];
const notFoundMeta = {
  title: 'Səhifə tapılmadı | SS.555 Sürücülük Dərsləri',
  description: 'Axtardığınız səhifə tapılmadı və ya ünvanı dəyişdirilmişdir.',
};

function setMeta(attribute: 'name' | 'property', key: string, content: string): void {
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function normalizePath(pathname: string): string {
  if (pathname === '/') return '/';
  return pathname.replace(/\/+$/, '');
}

/** Route dəyişdikcə unikal title, description, canonical və Open Graph məlumatlarını yeniləyir. */
export function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const path = normalizePath(pathname);
    const route = seoRoutes.find((entry) => entry.path === path);
    const title = route?.title ?? notFoundMeta.title;
    const description = route?.description ?? notFoundMeta.description;
    const url = `${siteConfig.siteUrl}${path === '/' ? '/' : path}`;
    const image = `${siteConfig.siteUrl}${seoImage}`;

    document.title = title;
    document.documentElement.lang = 'az';
    setMeta('name', 'description', description);
    setMeta('name', 'robots', route ? 'index,follow' : 'noindex,follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', description);
    setMeta('property', 'og:url', url);
    setMeta('property', 'og:image', image);
    setMeta('property', 'og:type', 'website');
    setMeta('property', 'og:site_name', siteConfig.name);
    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', description);
    setMeta('name', 'twitter:image', image);

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = url;
  }, [pathname]);

  return null;
}
