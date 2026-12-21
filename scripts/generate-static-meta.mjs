/**
 * Production build sonrası hər dil və route üçün ayrıca statik HTML yaradır:
 * unikal title/description, canonical, hreflang, Open Graph/Twitter meta, JSON-LD və sitemap.
 * Bu, JavaScript icra etməyən krawlerlərə də düzgün metadata təqdim edir.
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadEnv } from 'vite';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const indexPath = path.join(distDir, 'index.html');
const OG_LOCALES = { az: 'az_AZ', ru: 'ru_RU' };
const BRAND_NAMES = { az: 'SS.555 Sürücülük Dərsləri', ru: 'SS.555 Автошкола' };
const STRUCTURED_DESCRIPTIONS = {
  az: 'Nəzəri hazırlıq, praktiki sürücülük və imtahana hazırlıq üzrə sürücü təlimi.',
  ru: 'Теория, практическое вождение и подготовка к экзамену в автошколе SS.555.',
};

if (!fs.existsSync(indexPath)) {
  throw new Error('dist/index.html tapılmadı. Əvvəlcə "vite build" işlədin.');
}

const env = loadEnv('production', root, '');
const rawBase = env.VITE_BASE_PATH?.trim() || '/';
const basePath = `${rawBase.startsWith('/') ? rawBase : `/${rawBase}`}`.replace(/\/+$/, '') || '/';
let siteUrl = (env.VITE_SITE_URL?.trim() || 'https://ss555.example').replace(/\/+$/, '');
if (basePath !== '/' && !siteUrl.endsWith(basePath)) {
  siteUrl = `${siteUrl}${basePath}`;
}
const seoRoutes = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo.json'), 'utf8'));
const baseHtml = fs.readFileSync(indexPath, 'utf8').replaceAll('https://ss555.example', siteUrl);

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function routeUrl(routePath) {
  return routePath === '/' ? `${siteUrl}/` : `${siteUrl}${routePath}`;
}

function replaceOrThrow(html, pattern, replacement, label) {
  if (!pattern.test(html)) {
    throw new Error(`index.html-də "${label}" elementi tapılmadı.`);
  }
  return html.replace(pattern, replacement);
}

function setMeta(html, attribute, key, content) {
  const pattern = new RegExp(
    `<meta\\s+${attribute}="${escapeRegExp(key)}"\\s+content="[\\s\\S]*?"\\s*\\/?>`,
    'i',
  );
  const tag = `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  return replaceOrThrow(html, pattern, tag, `${attribute}:${key}`);
}

function alternatesForPage(page) {
  const entries = seoRoutes.filter((entry) => entry.page === page);
  const alternates = entries.map((entry) => ({
    hreflang: entry.locale,
    href: routeUrl(entry.path),
  }));
  const defaultEntry = entries.find((entry) => entry.locale === 'az');
  if (defaultEntry) {
    alternates.push({ hreflang: 'x-default', href: routeUrl(defaultEntry.path) });
  }
  return alternates;
}

function renderHtml({
  title,
  description,
  canonical,
  robots,
  image,
  locale,
  alternates,
  structuredDescription,
}) {
  let html = baseHtml;
  const lang = locale === 'ru' ? 'ru' : 'az';
  const alternateLocale = lang === 'ru' ? 'az' : 'ru';

  html = replaceOrThrow(html, /<html\s+lang="[^"]*">/i, `<html lang="${lang}">`, 'html lang');
  html = replaceOrThrow(
    html,
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(title)}</title>`,
    'title',
  );
  html = setMeta(html, 'name', 'description', description);
  html = setMeta(html, 'name', 'robots', robots);
  html = setMeta(html, 'property', 'og:title', title);
  html = setMeta(html, 'property', 'og:description', description);
  html = setMeta(html, 'property', 'og:url', canonical);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'og:locale', OG_LOCALES[lang]);
  html = setMeta(html, 'property', 'og:locale:alternate', OG_LOCALES[alternateLocale]);
  html = setMeta(html, 'name', 'twitter:title', title);
  html = setMeta(html, 'name', 'twitter:description', description);
  html = setMeta(html, 'name', 'twitter:image', image);
  html = replaceOrThrow(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    'canonical',
  );

  const alternateTags = alternates
    .map(
      (alternate) =>
        `    <link rel="alternate" hreflang="${escapeHtml(alternate.hreflang)}" href="${escapeHtml(alternate.href)}" data-seo-alternate="true" />`,
    )
    .join('\n');
  html = replaceOrThrow(
    html,
    /\s*<!-- i18n:alternates -->\s*/i,
    alternateTags ? `\n${alternateTags}\n` : '\n',
    'i18n:alternates',
  );

  const jsonLdPattern = /<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i;
  const jsonLdMatch = html.match(jsonLdPattern);
  if (!jsonLdMatch) {
    throw new Error('index.html-də JSON-LD skripti tapılmadı.');
  }
  const structuredData = JSON.parse(jsonLdMatch[1]);
  structuredData.name = BRAND_NAMES[lang];
  structuredData.description = structuredDescription;
  structuredData.url = canonical;
  structuredData.image = image;
  structuredData.inLanguage = lang;
  structuredData.knowsLanguage = lang;
  structuredData.areaServed = { '@type': 'City', name: lang === 'ru' ? 'Баку' : 'Bakı' };
  html = html.replace(
    jsonLdPattern,
    `<script type="application/ld+json">\n${JSON.stringify(structuredData, null, 2)}\n    </script>`,
  );

  return html;
}

const image = `${siteUrl}/images/og-cover.jpg`;
let routeCount = 0;

for (const route of seoRoutes) {
  const canonical = routeUrl(route.path);
  const html = renderHtml({
    title: route.title,
    description: route.description,
    canonical,
    robots: 'index,follow',
    image,
    locale: route.locale,
    alternates: alternatesForPage(route.page),
    structuredDescription: STRUCTURED_DESCRIPTIONS[route.locale],
  });

  if (route.path === '/') {
    fs.writeFileSync(indexPath, html, 'utf8');
  } else {
    const routeDir = path.join(distDir, ...route.path.split('/').filter(Boolean));
    fs.mkdirSync(routeDir, { recursive: true });
    fs.writeFileSync(path.join(routeDir, 'index.html'), html, 'utf8');
  }
  routeCount += 1;
}

// SPA fallback: static host 404.html-i qaytaranda tətbiq yönlənməni özü göstərir.
const notFoundHtml = renderHtml({
  title: 'Səhifə tapılmadı | SS.555 Sürücülük Dərsləri',
  description: 'Axtardığınız səhifə tapılmadı və ya ünvanı dəyişdirilmişdir.',
  canonical: `${siteUrl}/`,
  robots: 'noindex,follow',
  image,
  locale: 'az',
  alternates: [],
  structuredDescription: STRUCTURED_DESCRIPTIONS.az,
});
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

const today = new Date().toISOString().slice(0, 10);
const sitemapEntries = seoRoutes
  .map((route) => {
    const alternates = alternatesForPage(route.page)
      .map(
        (alternate) =>
          `    <xhtml:link rel="alternate" hreflang="${escapeHtml(alternate.hreflang)}" href="${escapeHtml(alternate.href)}" />`,
      )
      .join('\n');
    return [
      '  <url>',
      `    <loc>${escapeHtml(routeUrl(route.path))}</loc>`,
      alternates,
      `    <lastmod>${today}</lastmod>`,
      '    <changefreq>monthly</changefreq>',
      '  </url>',
    ].join('\n');
  })
  .join('\n');
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  sitemapEntries,
  '</urlset>',
  '',
].join('\n');
fs.writeFileSync(path.join(distDir, 'sitemap.xml'), sitemap, 'utf8');
fs.writeFileSync(
  path.join(distDir, 'robots.txt'),
  `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
  'utf8',
);

console.log(
  `Statik SEO hazırdır: ${routeCount} route (az + ru), 404.html, sitemap.xml, robots.txt (${siteUrl})`,
);
