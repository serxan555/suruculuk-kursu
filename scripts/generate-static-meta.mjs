/**
 * Production build sonrası hər route üçün ayrıca statik HTML yaradır:
 * unikal title/description, canonical, Open Graph/Twitter meta və sitemap.
 * Bu, JavaScript icra etməyən krawlerlərə də düzgün metadata təqdim edir.
 */
import fs from 'node:fs';
import path from 'node:path';
import { loadEnv } from 'vite';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const indexPath = path.join(distDir, 'index.html');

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
    throw new Error(`index.html-də "${label}" meta elementi tapılmadı.`);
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

function renderHtml({ title, description, canonical, robots, image }) {
  let html = baseHtml;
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
  html = setMeta(html, 'name', 'twitter:title', title);
  html = setMeta(html, 'name', 'twitter:description', description);
  html = setMeta(html, 'name', 'twitter:image', image);
  html = replaceOrThrow(
    html,
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
    'canonical',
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
});
fs.writeFileSync(path.join(distDir, '404.html'), notFoundHtml, 'utf8');

const today = new Date().toISOString().slice(0, 10);
const sitemapEntries = seoRoutes
  .map(
    (route) =>
      `  <url>\n    <loc>${escapeHtml(routeUrl(route.path))}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n  </url>`,
  )
  .join('\n');
const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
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
  `Statik SEO hazırdır: ${routeCount} route, 404.html, sitemap.xml, robots.txt (${siteUrl})`,
);
