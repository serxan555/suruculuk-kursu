/**
 * Production build üçün avtomatlaşdırılmış brauzer yoxlaması.
 * Xidməti özü qaldırır, Chrome-u playwright-core ilə idarə edir.
 *
 * İşlətmə: npm run build && npm run verify:ui
 */
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { chromium } from 'playwright-core';
import { loadEnv } from 'vite';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const outputDir = path.join(root, 'verification-output');
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const port = 4174;
const origin = 'http://127.0.0.1:' + port;
const env = loadEnv('production', root, '');
const rawBasePath = process.env.VITE_BASE_PATH?.trim() || env.VITE_BASE_PATH?.trim() || '/';
const basePrefix = (
  `${rawBasePath.startsWith('/') ? rawBasePath : `/${rawBasePath}`}`.replace(/\/+$/, '') || ''
).replace(/\/+$/, '');
const siteUrl = origin + basePrefix;
let publicSiteUrl = (
  process.env.VITE_SITE_URL?.trim() ||
  env.VITE_SITE_URL?.trim() ||
  'https://ss555.example'
).replace(/\/+$/, '');
if (basePrefix && !publicSiteUrl.endsWith(basePrefix)) publicSiteUrl = `${publicSiteUrl}${basePrefix}`;

const routes = [
  { path: '/', slug: 'home', activeNav: 'Ana səhifə', title: 'SS.555 Sürücülük Dərsləri | Sükan arxasında özünə güvən' },
  { path: '/kurs-haqqinda', slug: 'about', activeNav: 'Kurs haqqında' },
  { path: '/telim-proqrami', slug: 'programs', activeNav: 'Təlim proqramı' },
  { path: '/telimciler', slug: 'instructors', activeNav: 'Təlimçilər' },
  { path: '/reyler', slug: 'testimonials', activeNav: 'Rəylər' },
  { path: '/online-imtahan', slug: 'exam', activeNav: null },
  { path: '/elaqe', slug: 'contact', activeNav: 'Əlaqə' },
];

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
};

fs.mkdirSync(outputDir, { recursive: true });
for (const dir of ['desktop', 'mobile', 'tablet', 'laptop', 'reports']) {
  fs.mkdirSync(path.join(outputDir, dir), { recursive: true });
}

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  console.error('dist/index.html yoxdur. Əvvəlcə "npm run build" işlədin.');
  process.exit(1);
}
if (!fs.existsSync(chromePath)) {
  console.error('Chrome tapılmadı:', chromePath);
  process.exit(1);
}

// ---------------------------------------------------------------------------
// Statik server: route qovluqlarındakı index.html fayllarını təqdim edir.
// ---------------------------------------------------------------------------
const server = http.createServer((request, response) => {
  try {
    const url = new URL(request.url || '/', origin);
    let pathname = decodeURIComponent(url.pathname);
    if (pathname.includes('\0')) throw new Error('Invalid path');
    if (basePrefix) {
      if (pathname === basePrefix) {
        response.writeHead(308, { Location: `${basePrefix}/${url.search}` });
        response.end();
        return;
      }
      if (!pathname.startsWith(`${basePrefix}/`)) {
        response.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        response.end('Not found');
        return;
      }
      pathname = pathname.slice(basePrefix.length) || '/';
    }
    let filePath = path.join(distDir, pathname);
    if (!filePath.startsWith(distDir)) {
      response.writeHead(403);
      response.end('Forbidden');
      return;
    }
    let status = 200;
    if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
      const indexCandidate = path.join(filePath, 'index.html');
      if (fs.existsSync(indexCandidate)) filePath = indexCandidate;
    }
    if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
      const routeIndex = path.join(distDir, pathname, 'index.html');
      if (fs.existsSync(routeIndex)) {
        filePath = routeIndex;
      } else {
        filePath = path.join(distDir, '404.html');
        status = 404;
      }
    }
    const ext = path.extname(filePath).toLowerCase();
    response.writeHead(status, {
      'Content-Type': mimeTypes[ext] || 'application/octet-stream',
      'Cache-Control': 'no-store',
    });
    fs.createReadStream(filePath).pipe(response);
  } catch {
    response.writeHead(500);
    response.end('Server error');
  }
});

await new Promise((resolve) => server.listen(port, '127.0.0.1', resolve));
console.log('Test serveri:', siteUrl, '| ictimai URL:', publicSiteUrl);

const checks = [];
const failures = [];
const consoleErrors = [];
const axeSummary = {};
const brokenLinks = new Set();

function check(name, condition, detail = '') {
  const ok = Boolean(condition);
  checks.push({ name, ok, detail });
  if (!ok) failures.push({ name, detail });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? ' — ' + detail : ''}`);
  return ok;
}

// ---------------------------------------------------------------------------
// Brauzer
// ---------------------------------------------------------------------------
const browser = await chromium.launch({
  executablePath: chromePath,
  headless: true,
  args: ['--no-sandbox', '--disable-dev-shm-usage', '--hide-scrollbars'],
});

const commonContextOptions = {
  locale: 'az-AZ',
  timezoneId: 'Asia/Baku',
  colorScheme: 'light',
  reducedMotion: 'reduce',
};

async function attachErrorListeners(page, bucket) {
  page.on('pageerror', (error) => bucket.push(`pageerror: ${error.message}`));
  page.on('console', (message) => {
    if (message.type() === 'error') bucket.push(`console: ${message.text()}`);
  });
  page.on('requestfailed', (request) => {
    const failure = request.failure()?.errorText || 'unknown';
    if (!failure.includes('ERR_ABORTED')) {
      bucket.push(`requestfailed: ${request.url()} (${failure})`);
    }
  });
}

async function loadRoute(page, routePath) {
  await page.goto(siteUrl + routePath, { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForSelector('main h1', { state: 'visible', timeout: 15000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(350);
}

async function scrollThroughPage(page) {
  await page.evaluate(async () => {
    const step = Math.max(400, Math.floor(window.innerHeight * 0.8));
    for (let y = 0; y < document.body.scrollHeight; y += step) {
      window.scrollTo(0, y);
      await new Promise((resolve) => setTimeout(resolve, 55));
    }
    window.scrollTo(0, document.body.scrollHeight);
    await new Promise((resolve) => setTimeout(resolve, 180));
    // Lazy şəkilləri etibarlı yükləmək üçün hər birini görünüş sahəsinə gətir.
    for (const image of document.querySelectorAll('img[loading="lazy"]')) {
      image.scrollIntoView({ block: 'center', behavior: 'instant' });
      await new Promise((resolve) => setTimeout(resolve, 70));
    }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(250);
}

async function allImagesLoaded(page) {
  return page.evaluate(async () => {
    const images = Array.from(document.images);
    await Promise.all(
      images.map((img) => {
        if (img.complete) return Promise.resolve();
        return new Promise((resolve) => {
          img.addEventListener('load', resolve, { once: true });
          img.addEventListener('error', resolve, { once: true });
          setTimeout(resolve, 4000);
        });
      }),
    );
    const broken = images
      .filter((img) => img.naturalWidth === 0)
      .map((img) => img.currentSrc || img.getAttribute('src'));
    return { total: images.length, broken };
  });
}

async function runAxe(page, routeSlug) {
  await page.addScriptTag({ path: path.join(root, 'node_modules/axe-core/axe.min.js') });
  const result = await page.evaluate(async () => {
    return await window.axe.run(document, {
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'] },
    });
  });
  const violations = result.violations.map((violation) => ({
    id: violation.id,
    impact: violation.impact,
    help: violation.help,
    nodes: violation.nodes.slice(0, 4).map((node) => ({
      target: node.target.join(' '),
      summary: node.failureSummary?.replace(/\s+/g, ' ').slice(0, 300),
    })),
  }));
  axeSummary[routeSlug] = violations;
  fs.writeFileSync(
    path.join(outputDir, 'reports', 'axe-debug.json'),
    JSON.stringify(axeSummary, null, 2),
    'utf8',
  );
  const serious = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
  check(
    `Axe accessibility (${routeSlug})`,
    serious.length === 0,
    `ciddi/critical: ${serious.length}, bütün növ: ${violations.length}`,
  );
  return violations;
}

const seoRoutes = JSON.parse(fs.readFileSync(path.join(root, 'src/data/seo.json'), 'utf8'));
const seoByPath = new Map(seoRoutes.map((entry) => [entry.path, entry]));

// ---------------------------------------------------------------------------
// 1) Masaüstü: bütün route-lar, meta, şəkillər, link-lər, axe, screenshot
// ---------------------------------------------------------------------------
const desktopContext = await browser.newContext({
  ...commonContextOptions,
  viewport: { width: 1440, height: 1000 },
});
await desktopContext.addInitScript(() => {
  window.__openedUrls = [];
  window.open = (url) => {
    window.__openedUrls.push(String(url));
    return null;
  };
});
const desktopPage = await desktopContext.newPage();
desktopPage.setDefaultTimeout(15000);
const desktopErrors = [];
await attachErrorListeners(desktopPage, desktopErrors);

for (const route of routes) {
  await loadRoute(desktopPage, route.path);
  const slug = route.slug;
  await desktopPage.screenshot({
    path: path.join(outputDir, 'desktop', `${slug}-fold.png`),
    fullPage: false,
  });

  const pageInfo = await desktopPage.evaluate(() => {
    const canonical = document.querySelector('link[rel="canonical"]')?.getAttribute('href');
    const meta = (selector) => document.querySelector(selector)?.getAttribute('content');
    return {
      title: document.title,
      description: meta('meta[name="description"]'),
      robots: meta('meta[name="robots"]'),
      ogTitle: meta('meta[property="og:title"]'),
      ogUrl: meta('meta[property="og:url"]'),
      canonical,
      h1s: Array.from(document.querySelectorAll('h1')).map((el) => el.textContent?.trim()),
      mainExists: Boolean(document.querySelector('main#main-content')),
      lang: document.documentElement.lang,
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
      bodyScrollWidth: document.body.scrollWidth,
      hasSkipLink: Boolean(document.querySelector('a[href="#main-content"]')),
      footerGap: Math.max(
        0,
        Math.round(
          document.documentElement.scrollHeight -
            ((document.querySelector('footer')?.getBoundingClientRect().bottom ?? 0) + window.scrollY),
        ),
      ),
    };
  });

  const seo = seoByPath.get(route.path);
  check(`Meta title (${slug})`, pageInfo.title === seo.title, pageInfo.title);
  check(`Meta description (${slug})`, pageInfo.description === seo.description);
  check(`Canonical (${slug})`, pageInfo.canonical === `${publicSiteUrl}${route.path === '/' ? '/' : route.path}`, String(pageInfo.canonical));
  check(`OG url (${slug})`, pageInfo.ogUrl === pageInfo.canonical);
  check(`Bir h1 və landmarks (${slug})`, pageInfo.h1s.length === 1 && pageInfo.mainExists && pageInfo.lang === 'az' && pageInfo.hasSkipLink, JSON.stringify(pageInfo.h1s));
  check(`Horizontal overflow yoxdur, 1440px (${slug})`, pageInfo.scrollWidth <= pageInfo.innerWidth + 1 && pageInfo.bodyScrollWidth <= pageInfo.innerWidth + 1, `${pageInfo.scrollWidth}/${pageInfo.innerWidth}`);
  check(`Footer səhifənin sonundadır (${slug})`, pageInfo.footerGap <= 2, `gap=${pageInfo.footerGap}px`);

  if (route.activeNav) {
    const activeText = await desktopPage
      .locator('nav[aria-label="Əsas naviqasiya"] a[aria-current="page"]')
      .evaluateAll((elements) =>
        elements.map((element) => element.getAttribute('data-nav-item') || ''),
      );
    check(
      `Aktiv naviqasiya göstəricisi (${slug})`,
      activeText.length === 1 && activeText[0].trim() === route.activeNav,
      activeText.join(' | '),
    );
  } else {
    const activeCount = await desktopPage
      .locator('nav[aria-label="Əsas naviqasiya"] a[aria-current="page"]')
      .count();
    check(`Aktiv naviqasiya gözlənilmir (${slug})`, activeCount === 0, String(activeCount));
  }

  const links = await desktopPage.evaluate(() =>
    Array.from(document.querySelectorAll('a[href]')).map((anchor) => ({
      href: anchor.getAttribute('href') || '',
      label: (
        anchor.getAttribute('aria-label') ||
        anchor.textContent ||
        Array.from(anchor.querySelectorAll('img'))
          .map((image) => image.alt)
          .join(' ') ||
        ''
      ).trim(),
    })),
  );
  const unnamedLinks = links.filter((link) => !link.label);
  check(`Bütün link-lərin adı var (${slug})`, unnamedLinks.length === 0, `${unnamedLinks.length} adsız`);

  for (const link of links) {
    if (link.href.startsWith('#')) {
      const id = link.href.slice(1);
      const exists = await desktopPage.evaluate((targetId) => Boolean(document.getElementById(targetId)), id);
      if (!exists) brokenLinks.add(`${route.path} → ${link.href}`);
    } else if (link.href.startsWith('/')) {
      const target = new URL(link.href, siteUrl);
      if (target.origin === origin) {
        const response = await fetch(target.origin + target.pathname);
        if (!response.ok) brokenLinks.add(`${route.path} → ${link.href} (${response.status})`);
      }
    }
  }

  const buttons = await desktopPage.evaluate(() =>
    Array.from(document.querySelectorAll('button')).map((button) => ({
      label: (button.getAttribute('aria-label') || button.textContent || '').trim(),
    })),
  );
  check(`Bütün düymələrin adı var (${slug})`, buttons.every((button) => button.label.length > 0));

  await scrollThroughPage(desktopPage);
  const imageReport = await allImagesLoaded(desktopPage);
  check(
    `Bütün şəkillər yüklənir (${slug})`,
    imageReport.broken.length === 0,
    `total=${imageReport.total}, broken=${imageReport.broken.join(', ')}`,
  );

  await desktopPage.screenshot({
    path: path.join(outputDir, 'desktop', `${slug}-full.png`),
    fullPage: true,
  });

  await runAxe(desktopPage, slug);
}

check('Masaüstü konsol/şəbəkə xətaları yoxdur', desktopErrors.length === 0, desktopErrors.slice(0, 4).join(' || '));
check('Daxili linklər/səhifədaxili anchor-lar qırıq deyil', brokenLinks.size === 0, Array.from(brokenLinks).slice(0, 8).join(' || '));

// ---------------------------------------------------------------------------
// 2) Fərqli ekran ölçüləri: overflow, hero, naviqasiya
//    Telefon/planşet brauzerləri 1128px masaüstü düzəni göstərir; 1024px isə dar masaüstü pəncərəsidir.
// ---------------------------------------------------------------------------
const viewports = [
  { name: 'laptop', width: 1024, height: 768, dir: 'laptop' },
  { name: 'tablet', width: 768, height: 1024, dir: 'tablet' },
  { name: 'mobile', width: 390, height: 844, dir: 'mobile' },
  { name: 'small-mobile', width: 320, height: 720, dir: 'mobile' },
];

for (const viewport of viewports) {
  const context = await browser.newContext({
    ...commonContextOptions,
    viewport: { width: viewport.width, height: viewport.height },
    isMobile: viewport.width < 1024,
    hasTouch: viewport.width < 1024,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  await attachErrorListeners(page, errors);

  for (const route of routes) {
    await loadRoute(page, route.path);
    const info = await page.evaluate(() => {
      const h1 = document.querySelector('main h1');
      const rect = h1?.getBoundingClientRect();
      return {
        scrollWidth: document.documentElement.scrollWidth,
        bodyScrollWidth: document.body.scrollWidth,
        innerWidth: window.innerWidth,
        h1Visible: Boolean(rect && rect.width > 0 && rect.height > 0),
        hasVisibleVisual: Array.from(document.querySelectorAll('img, svg')).some((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.height > 0 && r.top < window.innerHeight && r.bottom > 0;
          }),
      };
    });
    check(
      `${viewport.name} ${viewport.width}px overflow yoxdur (${route.slug})`,
      info.scrollWidth <= info.innerWidth + 1 && info.bodyScrollWidth <= info.innerWidth + 1,
      `${info.scrollWidth}/${info.innerWidth}`,
    );
    check(`${viewport.name} h1 görünür (${route.slug})`, info.h1Visible);
    check(`${viewport.name} görünən visual element var (${route.slug})`, info.hasVisibleVisual);

    if (viewport.name === 'mobile' || viewport.name === 'tablet' || viewport.name === 'laptop') {
      await page.screenshot({
        path: path.join(outputDir, viewport.dir, `${route.slug}-fold-${viewport.width}.png`),
        fullPage: false,
      });
    }
    if (route.slug === 'home' && viewport.name === 'mobile') {
      await scrollThroughPage(page);
      const imageReport = await allImagesLoaded(page);
      check('Mobil bütün şəkillər yüklənir', imageReport.broken.length === 0, imageReport.broken.join(', '));
      await page.screenshot({
        path: path.join(outputDir, 'mobile', 'home-full-390.png'),
        fullPage: true,
      });
    }
    if (route.slug === 'home' && viewport.name === 'tablet') {
      await scrollThroughPage(page);
      await page.screenshot({
        path: path.join(outputDir, 'tablet', 'home-full-768.png'),
        fullPage: true,
      });
    }
  }

  const hamburger = page.locator('button[aria-label="Naviqasiya menyusunu aç"]');
  const desktopNav = page.locator('nav[aria-label="Əsas naviqasiya"]');
  check(`${viewport.name}: hamburger gizlidir`, !(await hamburger.isVisible()));
  check(`${viewport.name}: masaüstü naviqasiya görünür`, await desktopNav.isVisible());
  check(`${viewport.name} konsol xətası yoxdur`, errors.length === 0, errors.slice(0, 2).join(' || '));

  await context.close();
}

// ---------------------------------------------------------------------------
// 3) Dar masaüstü pəncərəsində hamburger menyu interaksiyası (800px)
// ---------------------------------------------------------------------------
{
  const context = await browser.newContext({
    ...commonContextOptions,
    viewport: { width: 800, height: 844 },
  });
  const page = await context.newPage();
  await loadRoute(page, '/');
  const menuButton = page.locator('button[aria-label="Naviqasiya menyusunu aç"]');
  await menuButton.click();
  const dialog = page.getByRole('dialog', { name: 'Naviqasiya menyusu' });
  await dialog.waitFor({ state: 'visible' });
  check('Mobil menyu açılır', await dialog.isVisible());
  await runAxe(page, 'state-mobile-menu');
  check(
    'Mobil menyu açıldıqda fokus menyunun daxilindədir',
    await page.evaluate(() => Boolean(document.activeElement?.closest('#mobile-navigation'))),
  );
  check('Menyu açıqda body kilidlənir', (await page.evaluate(() => document.body.style.overflow)) === 'hidden');
  check('Menyu düyməsində aria-expanded=true', (await menuButton.getAttribute('aria-expanded')) === 'true');
  await page.screenshot({ path: path.join(outputDir, 'laptop', 'menu-open-800.png'), fullPage: false });
  await dialog.getByRole('link', { name: /Kurs haqqında/ }).click();
  await page.waitForURL('**/kurs-haqqinda');
  await page.waitForSelector('main h1');
  check('Mobil menyu linki işləyir', page.url().endsWith('/kurs-haqqinda'));
  check('Menyu naviqasiyadan sonra bağlanır', (await page.getByRole('dialog', { name: 'Naviqasiya menyusu' }).count()) === 0);
  check('Body kilidi bağlanandan sonra açılır', (await page.evaluate(() => document.body.style.overflow)) !== 'hidden');
  await page.locator('button[aria-label="Naviqasiya menyusunu aç"]').click();
  await page.getByRole('dialog', { name: 'Naviqasiya menyusu' }).waitFor();
  await page.keyboard.press('Escape');
  await page.waitForTimeout(150);
  check('Mobil menyu Escape ilə bağlanır', (await page.getByRole('dialog', { name: 'Naviqasiya menyusu' }).count()) === 0);
  await context.close();
}

// ---------------------------------------------------------------------------
// 4) Telefon: masaüstü görünüş və minimum yan boşluqlar (390px)
// ---------------------------------------------------------------------------
{
  const context = await browser.newContext({
    ...commonContextOptions,
    viewport: { width: 390, height: 844 },
    screen: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  await loadRoute(page, '/');
  const info = await page.evaluate(() => {
    const isVisible = (element) =>
      Boolean(element && element.getClientRects().length && getComputedStyle(element).visibility !== 'hidden');
    const container = document.querySelector('header .page-container');
    const style = getComputedStyle(container);
    const rect = container.getBoundingClientRect();
    return {
      innerWidth: window.innerWidth,
      scrollWidth: document.documentElement.scrollWidth,
      bodyScrollWidth: document.body.scrollWidth,
      viewport: document.querySelector('meta[name="viewport"]')?.getAttribute('content') ?? '',
      compactGutters: document.documentElement.dataset.compactGutters ?? null,
      paddingLeft: style.paddingLeft,
      paddingRight: style.paddingRight,
      contentLeft: rect.left + parseFloat(style.paddingLeft),
      contentRight: rect.right - parseFloat(style.paddingRight),
      hamburgerVisible: isVisible(
        document.querySelector('button[aria-label="Naviqasiya menyusunu aç"]'),
      ),
      desktopNavVisible: isVisible(document.querySelector('nav[aria-label="Əsas naviqasiya"]')),
      registerVisible: isVisible(document.querySelector('header a[href*="#qeydiyyat"]')),
    };
  });
  check(
    'Telefon: 1128px masaüstü viewport tətbiq olunur',
    info.innerWidth === 1128 && info.viewport === 'width=1128',
    `${info.innerWidth}, ${info.viewport}`,
  );
  check(
    'Telefon: masaüstü naviqasiya və qeydiyyat düyməsi görünür',
    info.desktopNavVisible && info.registerVisible && !info.hamburgerVisible,
    JSON.stringify({
      nav: info.desktopNavVisible,
      register: info.registerVisible,
      hamburger: info.hamburgerVisible,
    }),
  );
  check(
    'Telefon: yan boşluqlar 16px-dir',
    info.compactGutters === 'true' && info.paddingLeft === '16px' && info.paddingRight === '16px',
    `${info.compactGutters}, ${info.paddingLeft}/${info.paddingRight}`,
  );
  check(
    'Telefon: məzmun sol və sağ kənara yaxındır',
    info.contentLeft <= 16.5 && 1128 - info.contentRight <= 16.5,
    `sol=${info.contentLeft}px, sağ=${1128 - info.contentRight}px`,
  );
  check(
    'Telefon: üfüqi sürüşmə yoxdur',
    info.scrollWidth <= info.innerWidth + 1 && info.bodyScrollWidth <= info.innerWidth + 1,
    `${info.scrollWidth}, ${info.bodyScrollWidth}/${info.innerWidth}`,
  );
  await runAxe(page, 'state-phone-desktop');
  await context.close();
}

// ---------------------------------------------------------------------------
// 5) Təlimçi profili modalı, rəy karuseli, proqram anchor-ı
// ---------------------------------------------------------------------------
{
  const page = await desktopContext.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  await attachErrorListeners(page, errors);

  await loadRoute(page, '/telimciler');
  const openButton = page.getByRole('button', { name: 'Ətraflı profilə bax' }).first();
  await openButton.click();
  const profileDialog = page.getByRole('dialog');
  await profileDialog.waitFor({ state: 'visible' });
  check('Təlimçi modalı açılır', await profileDialog.isVisible());
  await runAxe(page, 'state-instructor-dialog');
  check(
    'Təlimçi modalında ətraflı profil layout-u var',
    (await profileDialog.getByRole('heading', { level: 2 }).textContent()) === 'Ad, soyad əlavə olunacaq' &&
      (await profileDialog.getByText('Tədris kateqoriyaları').count()) > 0 &&
      (await profileDialog.getByText('Tədris yanaşması').count()) > 0,
  );
  await page.keyboard.press('Escape');
  await profileDialog.waitFor({ state: 'hidden' });
  check('Təlimçi modalı Escape ilə bağlanır', (await page.getByRole('dialog').count()) === 0);
  check(
    'Modal bağlandıqdan sonra fokus düyməyə qayıdır',
    (await page.evaluate(() => document.activeElement?.getAttribute('aria-haspopup'))) === 'dialog',
  );
  check('Modal bağlandıqdan sonra body kilidi açılır', (await page.evaluate(() => document.body.style.overflow)) !== 'hidden');

  await loadRoute(page, '/reyler');
  const before = await page.locator('article[aria-label^="Nümunə rəy kartı"] span.tabular-nums').textContent();
  await page.getByRole('button', { name: 'Növbəti rəy' }).click();
  await page.waitForTimeout(200);
  const after = await page.locator('article[aria-label^="Nümunə rəy kartı"] span.tabular-nums').textContent();
  check('Rəy karuseli növbəti slayda keçir', before?.trim() === '01 / 03' && after?.trim() === '02 / 03', `${before} → ${after}`);
  const ratingVisible = await page.getByText(/Orta reytinq/).count();
  check('Real reytinq məlumatı olmadan ulduz reytinqi göstərilmir', ratingVisible === 0);
  check('Rəy səhifəsində uydurma rəy yoxdur', (await page.getByText('Tələbə rəyi burada görünəcək.').count()) === 1);
  check('Video rəy placeholder-ləri var', (await page.getByText('Video hazırlanır').count()) === 3);

  await loadRoute(page, '/telim-proqrami#nazari-hazirliq');
  await page.waitForTimeout(600);
  const anchorTop = await page.locator('#nazari-hazirliq').evaluate((el) => Math.round(el.getBoundingClientRect().top));
  check('Proqram anchor-ı sticky header altında düzgün açılır', anchorTop >= 70 && anchorTop <= 160, `top=${anchorTop}`);
  check('Proqram səhifəsində kateqoriya/müddət/qiymət placeholder-ləri var', (await page.getByText('Məlumat əlavə olunacaq').count()) >= 9);
  check('Təlimçi/rəy/proqram interaksiyalarında konsol xətası yoxdur', errors.length === 0, errors.slice(0, 3).join(' || '));
  await page.close();
}

// ---------------------------------------------------------------------------
// 4b) Header naviqasiyası: video referansındakı hover effekti
// ---------------------------------------------------------------------------
{
  const motionContext = await browser.newContext({
    ...commonContextOptions,
    reducedMotion: 'no-preference',
    viewport: { width: 1440, height: 1000 },
  });
  const page = await motionContext.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  await attachErrorListeners(page, errors);
  await loadRoute(page, '/');

  const centering = (pillBox, linkBox) =>
    Boolean(
      pillBox &&
        linkBox &&
        Math.abs(pillBox.x + pillBox.width / 2 - (linkBox.x + linkBox.width / 2)) < 3 &&
        Math.abs(pillBox.y + pillBox.height / 2 - (linkBox.y + linkBox.height / 2)) < 3,
    );
  const pillLocator = page.locator('[data-testid="nav-pill"]');
  const hoverLink = page.locator('[data-nav-item="Təlim proqramı"]');
  const homeLink = page.locator('[data-nav-item="Ana səhifə"]');

  await page.waitForTimeout(500);
  check(
    'Naviqasiya pill-i ilkin olaraq aktiv səhifədədir',
    centering(await pillLocator.boundingBox(), await homeLink.boundingBox()),
  );

  await hoverLink.hover();
  await page.waitForTimeout(100);
  const midText = await hoverLink.evaluate(
    (element) => element.querySelector('span.absolute')?.textContent?.trim() ?? '',
  );
  await page.waitForTimeout(650);
  const finalText = await hoverLink.evaluate(
    (element) => element.querySelector('span.absolute')?.textContent?.trim() ?? '',
  );
  check(
    'Hover zamanı mətn decode animasiyası ilə açılır',
    midText !== 'Təlim proqramı' && finalText === 'Təlim proqramı',
    `mid="${midText}" → final="${finalText}"`,
  );
  check(
    'Hover zamanı neon pill hover olunan bölməyə sürüşür',
    centering(await pillLocator.boundingBox(), await hoverLink.boundingBox()),
  );
  check(
    'Hover effekti aktiv səhifə göstəricisini silmir',
    (await page.locator('nav[aria-label="Əsas naviqasiya"] a[aria-current="page"]').getAttribute('data-nav-item')) === 'Ana səhifə',
  );
  check(
    'Hover zamanı ripple/dalğa elementi yaradılır',
    (await page.locator('.nav-ripple').count()) === 1,
  );
  await page.screenshot({
    path: path.join(outputDir, 'desktop', 'home-nav-hover.png'),
    fullPage: false,
  });
  await runAxe(page, 'state-nav-hover');

  await page.mouse.move(720, 480);
  await page.waitForTimeout(700);
  check(
    'Maus naviqasiyadan çıxdıqda pill aktiv bölməyə qayıdır',
    centering(await pillLocator.boundingBox(), await homeLink.boundingBox()),
  );
  check(
    'Maus çıxdıqdan sonra mətn öz son formasındadır',
    (await hoverLink.evaluate((element) => element.querySelector('span.absolute')?.textContent?.trim())) === 'Təlim proqramı',
  );

  await hoverLink.focus();
  await page.waitForTimeout(650);
  check(
    'Klaviatura fokusu da hover effektini işə salır',
    centering(await pillLocator.boundingBox(), await hoverLink.boundingBox()),
  );

  // Primary/Secondary düymələri və xüsusi düymələr də eyni decode effektini alır.
  await page.mouse.move(720, 480);
  await page.waitForTimeout(100);
  const primaryButton = page.getByRole('link', { name: 'Dərsə yazıl', exact: true });
  const readDecodedText = (locator) => locator.locator('[data-decode-output]').first().innerText();
  const primaryBoxBefore = await primaryButton.boundingBox();
  await primaryButton.hover();
  await page.waitForTimeout(110);
  const primaryMidText = await readDecodedText(primaryButton);
  const primaryBoxDuring = await primaryButton.boundingBox();
  const primaryHitDuring = await primaryButton.evaluate((element) => {
    const rect = element.getBoundingClientRect();
    const hit = document.elementFromPoint(rect.left + rect.width / 2, rect.top + rect.height / 2);
    return {
      insideButton: Boolean(hit && element.contains(hit)),
      onAnimatedText: Boolean(hit?.closest('[data-decode-output]')),
      target: hit?.tagName ?? null,
    };
  });
  await page.waitForTimeout(650);
  const primaryFinalText = await readDecodedText(primaryButton);
  check(
    'Əsas düymə hover zamanı decode animasiyası ilə açılır',
    primaryMidText !== 'Dərsə yazıl' && primaryFinalText === 'Dərsə yazıl',
    `mid="${primaryMidText}" → final="${primaryFinalText}"`,
  );
  check(
    'Decode zamanı əsas düymənin ölçüsü dəyişmir',
    Boolean(primaryBoxBefore && primaryBoxDuring) &&
      Math.abs(primaryBoxBefore.width - primaryBoxDuring.width) < 1 &&
      Math.abs(primaryBoxBefore.height - primaryBoxDuring.height) < 1,
    `${primaryBoxBefore?.width}x${primaryBoxBefore?.height} → ${primaryBoxDuring?.width}x${primaryBoxDuring?.height}`,
  );
  check(
    'Decode zamanı animasiya olunan mətn klik hədəfini tutmur',
    primaryHitDuring.insideButton && !primaryHitDuring.onAnimatedText,
    JSON.stringify(primaryHitDuring),
  );

  const secondaryButton = page.getByRole('link', { name: 'Proqramla tanış ol', exact: true });
  await secondaryButton.hover();
  await page.waitForTimeout(110);
  const secondaryMidText = await readDecodedText(secondaryButton);
  const primaryResetText = await readDecodedText(primaryButton);
  await page.waitForTimeout(650);
  const secondaryFinalText = await readDecodedText(secondaryButton);
  check(
    'İkinci dərəcəli düymə hover zamanı decode animasiyası ilə açılır',
    secondaryMidText !== 'Proqramla tanış ol' && secondaryFinalText === 'Proqramla tanış ol',
    `mid="${secondaryMidText}" → final="${secondaryFinalText}"`,
  );
  check(
    'Maus düymədən çıxdıqda mətn ilkin formasına qayıdır',
    primaryResetText === 'Dərsə yazıl',
    `mətn="${primaryResetText}"`,
  );

  await loadRoute(page, '/telimciler');
  const instructorButton = page
    .getByRole('button', { name: 'Ətraflı profilə bax', exact: true })
    .first();
  await instructorButton.scrollIntoViewIfNeeded();
  await page.waitForTimeout(700);
  await instructorButton.hover();
  await page.waitForTimeout(110);
  const instructorMidText = await readDecodedText(instructorButton);
  await page.waitForTimeout(650);
  const instructorFinalText = await readDecodedText(instructorButton);
  check(
    'Xüsusi təlimçi düyməsi hover zamanı decode animasiyası ilə açılır',
    instructorMidText !== 'Ətraflı profilə bax' && instructorFinalText === 'Ətraflı profilə bax',
    `mid="${instructorMidText}" → final="${instructorFinalText}"`,
  );

  await page.mouse.move(720, 480);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.waitForTimeout(100);
  await instructorButton.hover();
  await page.waitForTimeout(150);
  check(
    'Hərəkəti azaltma rejimində düymə mətni decode olunmur',
    (await readDecodedText(instructorButton)) === 'Ətraflı profilə bax',
  );
  await page.emulateMedia({ reducedMotion: 'no-preference' });

  check('Hover interaksiyasında konsol xətası yoxdur', errors.length === 0, errors.slice(0, 2).join(' || '));
  await motionContext.close();
}

// ---------------------------------------------------------------------------
// 4b-2) Decode animasiyası bitməmiş düymə/link klikləri
// ---------------------------------------------------------------------------
{
  const context = await browser.newContext({
    ...commonContextOptions,
    reducedMotion: 'no-preference',
    viewport: { width: 1440, height: 1000 },
  });
  const page = await context.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  await attachErrorListeners(page, errors);

  await loadRoute(page, '/telimciler');
  const instructorButton = page
    .getByRole('button', { name: 'Ətraflı profilə bax', exact: true })
    .first();
  await instructorButton.scrollIntoViewIfNeeded();
  await page.waitForTimeout(450);
  const instructorBox = await instructorButton.boundingBox();
  if (instructorBox) {
    await page.mouse.move(instructorBox.x + instructorBox.width / 2, instructorBox.y + instructorBox.height / 2);
    await page.waitForTimeout(90);
    const midText = await instructorButton
      .locator('[data-decode-output]')
      .evaluate((element) => element.textContent ?? '');
    await page.mouse.down();
    await page.waitForTimeout(30);
    await page.mouse.up();
    const dialog = page.getByRole('dialog');
    const opened = await dialog
      .waitFor({ state: 'visible', timeout: 1500 })
      .then(() => true)
      .catch(() => false);
    check(
      'Decode animasiyası bitməmiş düyməyə klik action-u yerinə yetirir',
      opened && midText !== 'Ətraflı profilə bax',
      `açıldı=${opened}, mid="${midText}"`,
    );
    if (opened) {
      await page.keyboard.press('Escape');
      await page.waitForTimeout(200);
    }
  } else {
    check('Decode animasiyası bitməmiş düyməyə klik action-u yerinə yetirir', false, 'Düymə ölçüsü tapılmadı');
  }

  await loadRoute(page, '/');
  await page.mouse.move(720, 480);
  const heroLink = page.getByRole('link', { name: 'Dərsə yazıl', exact: true }).first();
  const heroBox = await heroLink.boundingBox();
  if (heroBox) {
    await page.mouse.move(heroBox.x + heroBox.width / 2, heroBox.y + heroBox.height / 2);
    await page.waitForTimeout(90);
    const midText = await heroLink
      .locator('[data-decode-output]')
      .evaluate((element) => element.textContent ?? '');
    await page.mouse.down();
    await page.waitForTimeout(30);
    await page.mouse.up();
    const navigated = await page
      .waitForURL((url) => url.pathname.endsWith('/elaqe') && url.hash === '#qeydiyyat', { timeout: 2000 })
      .then(() => true)
      .catch(() => false);
    check(
      'Decode animasiyası bitməmiş linkə klik naviqasiyanı yerinə yetirir',
      navigated && midText !== 'Dərsə yazıl',
      `getdi=${navigated}, mid="${midText}"`,
    );
  } else {
    check('Decode animasiyası bitməmiş linkə klik naviqasiyanı yerinə yetirir', false, 'Link ölçüsü tapılmadı');
  }

  check('Animasiya zamanı kliklərdə konsol xətası yoxdur', errors.length === 0, errors.slice(0, 2).join(' || '));
  await context.close();
}

// ---------------------------------------------------------------------------
// 4c) YouTube dərsləri və real əlaqə məlumatları
// ---------------------------------------------------------------------------
{
  const page = await desktopContext.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  await attachErrorListeners(page, errors);
  await loadRoute(page, '/');

  await page.locator('footer .site-logo__img').scrollIntoViewIfNeeded();
  await page
    .waitForFunction(
      () =>
        ['header', 'footer'].every((scope) => {
          const image = document.querySelector(`${scope} .site-logo__img`);
          return Boolean(image && image.complete && image.naturalWidth > 0 && image.currentSrc.endsWith('.svg'));
        }),
      null,
      { timeout: 5000 },
    )
    .catch(() => {});
  const logoReport = await page.evaluate(() => {
    const read = (scope) => {
      const image = document.querySelector(`${scope} .site-logo__img`);
      if (!image) return null;
      const wrapper = image.closest('.site-logo__mark');
      const imgStyle = getComputedStyle(image);
      const wrapStyle = wrapper ? getComputedStyle(wrapper) : null;
      return {
        src: image.currentSrc,
        srcset: image.getAttribute('srcset') || '',
        height: parseFloat(imgStyle.height),
        width: parseFloat(imgStyle.width),
        objectFit: imgStyle.objectFit,
        imageRendering: imgStyle.imageRendering,
        wrapperBg: wrapStyle?.backgroundColor,
        wrapperPadding: wrapStyle?.paddingTop,
        wrapperRadius: wrapStyle?.borderRadius,
        svgSource: Boolean(image.closest('picture')?.querySelector('source[type="image/svg+xml"]')),
        hasWidthAttr: image.hasAttribute('width'),
        hasHeightAttr: image.hasAttribute('height'),
      };
    };
    return { header: read('header'), footer: read('footer') };
  });
  const headerLogoOk =
    Boolean(logoReport.header) &&
    logoReport.header.src.endsWith('.svg') &&
    logoReport.header.height >= 48 &&
    logoReport.header.height <= 64 &&
    logoReport.header.width > 0 &&
    logoReport.header.objectFit === 'contain' &&
    logoReport.header.imageRendering !== 'pixelated' &&
    logoReport.header.wrapperBg === 'rgba(0, 0, 0, 0)' &&
    logoReport.header.wrapperPadding === '0px' &&
    logoReport.header.wrapperRadius === '0px' &&
    logoReport.header.srcset.includes('2x') &&
    logoReport.header.svgSource &&
    !logoReport.header.hasWidthAttr &&
    !logoReport.header.hasHeightAttr;
  check(
    'Header loqosu: şəffaf SVG, height 48–64px, width auto, object-fit contain, srcset 2x',
    headerLogoOk,
    JSON.stringify(logoReport.header),
  );
  const footerLogoOk =
    Boolean(logoReport.footer) &&
    logoReport.footer.src.endsWith('.svg') &&
    logoReport.footer.height >= 48 &&
    logoReport.footer.height <= 64 &&
    logoReport.footer.width > 0 &&
    logoReport.footer.objectFit === 'contain' &&
    logoReport.footer.imageRendering !== 'pixelated' &&
    logoReport.footer.wrapperBg === 'rgba(0, 0, 0, 0)' &&
    logoReport.footer.wrapperPadding === '0px' &&
    logoReport.footer.wrapperRadius === '0px' &&
    logoReport.footer.srcset.includes('2x') &&
    logoReport.footer.svgSource &&
    !logoReport.footer.hasWidthAttr &&
    !logoReport.footer.hasHeightAttr;
  check(
    'Footer loqosu: şəffaf SVG, height 48–64px, width auto, object-fit contain, srcset 2x',
    footerLogoOk,
    JSON.stringify(logoReport.footer),
  );

  const youtubeHeading = page.getByRole('heading', { name: /Bizi YouTubedən izləyin/ });
  await youtubeHeading.scrollIntoViewIfNeeded();
  await page
    .waitForFunction(
      () =>
        Array.from(document.querySelectorAll('#youtube-dersleri img')).every(
          (image) => image.complete && image.naturalWidth > 0,
        ),
      null,
      { timeout: 5000 },
    )
    .catch(() => {});
  check('YouTube dərsləri bölməsi mövcuddur', await youtubeHeading.isVisible());
  const lessonLinks = page.locator('#youtube-dersleri a[href^="https://www.youtube.com/watch?v="]');
  check('YouTube bölməsində 3 real dərs kartı var', (await lessonLinks.count()) === 3);
  const lessonHrefs = await lessonLinks.evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('href')),
  );
  check(
    'YouTube dərs linkləri kanaldan seçilmiş real videolardır',
    lessonHrefs.includes('https://www.youtube.com/watch?v=fKL3GGVokjc') &&
      lessonHrefs.includes('https://www.youtube.com/watch?v=ctO1G1zDqBk') &&
      lessonHrefs.includes('https://www.youtube.com/watch?v=x7BWdeFAusk'),
    lessonHrefs.join(', '),
  );
  const youtubeThumbnails = await page.locator('#youtube-dersleri img').evaluateAll((images) =>
    images.map((image) => ({ src: image.getAttribute('src') || '', loaded: image.complete && image.naturalWidth > 0 })),
  );
  check(
    'YouTube dərs thumbnail-ləri yüklənir',
    youtubeThumbnails.length === 3 &&
      youtubeThumbnails.every((image) => image.src.includes('/images/youtube/') && image.loaded),
    youtubeThumbnails.map((image) => `${image.src}:${image.loaded}`).join(', '),
  );
  const moreButton = page.getByRole('link', { name: 'Ətraflı — YouTube kanalına keç' });
  const moreHref = await moreButton.getAttribute('href');
  check(
    'YouTube “Ətraflı” düyməsi kanal ünvanına yönləndirir',
    moreHref === 'https://www.youtube.com/@ss555suruculukkurslari' &&
      (await moreButton.getAttribute('target')) === '_blank',
  );
  check(
    'YouTube kanal linki footer-də də mövcuddur',
    (await page.locator('footer a[href="https://www.youtube.com/@ss555suruculukkurslari"]').count()) === 1,
  );

  await loadRoute(page, '/elaqe');
  const contactInfo = await page.evaluate(() => {
    const hrefs = (selector) =>
      Array.from(document.querySelectorAll(selector)).map((element) => element.getAttribute('href') || '');
    return {
      text: document.body.innerText,
      whatsapp: hrefs('a[href^="https://wa.me/"]'),
      mail: hrefs('a[href^="mailto:"]'),
      instagram: hrefs('a[href*="instagram.com/suruculuk_dersleri_ss.555"]'),
      maps: hrefs('a[href*="maps.app.goo.gl/eez3GM2vAcmz1LoY6"]'),
    };
  });
  check(
    'Telefon nömrəsi göstərilir və WhatsApp-a yönləndirir',
    contactInfo.text.includes('+994 70 303 00 43') &&
      contactInfo.whatsapp.some((href) => href.includes('wa.me/994703030043')),
  );
  check(
    'E-poçt ünvanı göstərilir və mailto linki işləyir',
    contactInfo.text.includes('ssemedbeyli@gmail.com') &&
      contactInfo.mail.includes('mailto:ssemedbeyli@gmail.com'),
  );
  check(
    'Instagram linki rəsmi profilə yönləndirir',
    contactInfo.instagram.length > 0 &&
      contactInfo.instagram.every((href) =>
        href.startsWith('https://www.instagram.com/suruculuk_dersleri_ss.555/'),
      ) &&
        contactInfo.text.includes('@suruculuk_dersleri_ss.555'),
  );
  check(
    'Ünvan göstərilir, ünvan və xəritə Google Maps-ə yönləndirir',
    contactInfo.text.includes('Nizami mall, 1-ci mərtəbə') &&
      contactInfo.maps.length >= 3 &&
      contactInfo.maps.every((href) => href === 'https://maps.app.goo.gl/eez3GM2vAcmz1LoY6'),
    `maps links: ${contactInfo.maps.length}`,
  );
  check('İş saatları bölməsi saytdan silinib', !contactInfo.text.includes('İş saatları'));
  check('Kontakt/YouTube konsol xətası yoxdur', errors.length === 0, errors.slice(0, 2).join(' || '));
  await page.close();
}

// ---------------------------------------------------------------------------
// 4d) Partnyorlar bölməsi
// ---------------------------------------------------------------------------
{
  const page = await desktopContext.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  await attachErrorListeners(page, errors);
  await loadRoute(page, '/');

  const expectedPartners = [
    { name: 'ASAN xidmət', href: 'https://asan.gov.az/' },
    { name: 'AzTV', href: 'https://www.aztv.az/' },
    { name: 'Azad Azərbaycan TV', href: 'https://www.atv.az/' },
    { name: 'ARB TV', href: 'https://www.arbtv.az/' },
    { name: 'İctimai TV', href: 'https://itv.az/' },
    { name: 'Radio Enerji 101.1 FM', href: 'https://enerjifm.az/' },
  ];
  const partnersHeading = page.locator('#partners-heading');
  await partnersHeading.scrollIntoViewIfNeeded();
  await page.waitForFunction(
    () => {
      const images = Array.from(document.querySelectorAll('#partnyorlar ul img'));
      return (
        images.length === 6 &&
        images.every((image) => image.complete && image.naturalWidth > 0)
      );
    },
    null,
    { timeout: 5000 },
  );

  check(
    'Partnyorlar bölməsi mövcuddur',
    (await partnersHeading.textContent())?.includes('partnyorlar'),
  );
  const partnerInfo = await page
    .locator('#partnyorlar ul > li > a')
    .evaluateAll((anchors) =>
      anchors.map((anchor) => {
        const image = anchor.querySelector('img');
        const rect = anchor.getBoundingClientRect();
        const imageRect = image?.getBoundingClientRect();
        return {
          href: anchor.getAttribute('href'),
          target: anchor.getAttribute('target'),
          rel: anchor.getAttribute('rel') || '',
          label: (anchor.getAttribute('aria-label') || anchor.textContent || '').trim(),
          name: anchor.querySelector('h3')?.textContent?.trim() || '',
          domain: anchor.querySelector('h3 + p')?.textContent?.trim() || anchor.querySelector('h3 ~ div p')?.textContent?.trim() || '',
          logoSrc: image?.getAttribute('src') || '',
          logoLoaded: Boolean(image && image.complete && image.naturalWidth > 0),
          cardWidth: Math.round(rect.width),
          cardHeight: Math.round(rect.height),
          logoWidth: Math.round(imageRect?.width || 0),
          logoHeight: Math.round(imageRect?.height || 0),
        };
      }),
    );
  check('Partnyorlar bölməsində 6 kart var', partnerInfo.length === 6, `kart=${partnerInfo.length}`);
  check(
    'Partnyorların adları düzgün göstərilir',
    expectedPartners.every((expected, index) => partnerInfo[index]?.name === expected.name),
    partnerInfo.map((partner) => partner.name).join(' | '),
  );
  check(
    'Partnyor linkləri verilmiş rəsmi saytlara yönləndirir',
    expectedPartners.every((expected, index) => partnerInfo[index]?.href === expected.href),
    partnerInfo.map((partner) => partner.href).join(' | '),
  );
  check(
    'Partnyor linkləri yeni pəncərədə təhlükəsiz açılır',
    partnerInfo.every(
      (partner) =>
        partner.target === '_blank' &&
        partner.rel.split(/\s+/).includes('noopener') &&
        partner.rel.split(/\s+/).includes('noreferrer'),
    ),
  );
  check(
    'Partnyor linklərinin aydın adı və domeni var',
    partnerInfo.every(
      (partner) =>
        partner.label.includes(partner.name) &&
        partner.label.includes('yeni pəncərədə') &&
        partner.domain.length > 0,
    ),
  );
  check(
    'Partnyor loqoları lokal fayllardan yüklənir',
    partnerInfo.every(
      (partner) =>
        partner.logoSrc.includes('/images/partners/') &&
        partner.logoLoaded &&
        partner.logoWidth >= 35 &&
        partner.logoHeight >= 20 &&
        partner.logoWidth < partner.cardWidth &&
        partner.logoHeight < partner.cardHeight,
    ),
    partnerInfo
      .map(
        (partner) =>
          `${partner.logoSrc}:${partner.logoLoaded}:${partner.logoWidth}x${partner.logoHeight}`,
      )
      .join(', '),
  );
  check(
    'Footer-də Partnyorlar bölməsinə keçid var',
    (await page.locator('footer a[href$="#partnyorlar"]').count()) === 1,
  );

  await page.locator('#partnyorlar').screenshot({
    path: path.join(outputDir, 'desktop', 'home-partners-1440.png'),
  });

  await page.locator('footer a[href$="#partnyorlar"]').click();
  await page.waitForTimeout(500);
  const partnerTop = await page
    .locator('#partnyorlar')
    .evaluate((section) => Math.round(section.getBoundingClientRect().top));
  check(
    'Footer linki Partnyorlar bölməsinə düzgün sürüşdürür',
    partnerTop >= 72 && partnerTop <= 130 && page.url().endsWith('#partnyorlar'),
    `top=${partnerTop}, url=${page.url()}`,
  );
  check('Partnyorlar bölməsində konsol xətası yoxdur', errors.length === 0, errors.slice(0, 2).join(' || '));
  await page.close();
}

// ---------------------------------------------------------------------------
// 6) Qeydiyyat formu
// ---------------------------------------------------------------------------
{
  const page = await desktopContext.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  await attachErrorListeners(page, errors);
  await page.goto(siteUrl + '/elaqe?kurs=praktiki-surus#qeydiyyat', { waitUntil: 'networkidle' });
  await page.waitForSelector('main h1');
  await page.waitForTimeout(700);

  const top = await page.locator('#qeydiyyat').evaluate((el) => Math.round(el.getBoundingClientRect().top));
  check('Qeydiyyat anchor-ı düzgün mövqeyə sürüşür', top >= 70 && top <= 170, `top=${top}`);
  check('Query parametrindən kurs əvvəlcədən seçilir', (await page.locator('select[name="course"]').inputValue()) === 'praktiki-surus');

  const submit = page.getByRole('button', { name: 'WhatsApp ilə göndər' });
  await submit.click();
  await page.waitForTimeout(150);
  const errorCount = await page.locator('[id$="-error"]').count();
  check('Boş form validasiyası xəta göstərir', errorCount === 4, `errors=${errorCount}`);
  check('İlk səhv sahə fokuslanır', (await page.evaluate(() => document.activeElement?.getAttribute('name'))) === 'fullName');
  check('Name sahəsində aria-invalid=true', (await page.locator('input[name="fullName"]').getAttribute('aria-invalid')) === 'true');

  await page.locator('input[name="fullName"]').fill('Aysel Məmmədova');
  await page.locator('input[name="phone"]').fill('12345');
  await page.locator('label:has(input[name="format"][value="ferdi"])').click();
  await page.locator('label:has(input[name="consent"])').click();
  await submit.click();
  await page.waitForTimeout(150);
  check('Yanlış telefon nömrəsi xətası görünür', (await page.locator('input[name="phone"]').getAttribute('aria-invalid')) === 'true');
  check('Yanlış nömrə ilə WhatsApp açılmır', (await page.evaluate(() => window.__openedUrls.length)) === 0);

  await page.locator('input[name="phone"]').fill('0501234567');
  await page.locator('input[name="phone"]').blur();
  await page.waitForTimeout(100);
  check('Telefon nömrəsi avtomatik formatlanır', (await page.locator('input[name="phone"]').inputValue()) === '+994 50 123 45 67', await page.locator('input[name="phone"]').inputValue());

  await page.locator('textarea[name="message"]').fill('Axşam dərsləri ilə maraqlanıram.');
  await submit.click();
  await page.waitForTimeout(250);
  const openedUrls = await page.evaluate(() => window.__openedUrls);
  const successBanner = page.getByRole('status').filter({ hasText: 'Müraciətiniz WhatsApp üçün hazırdır.' });
  check('Düzgün form WhatsApp linkini açır', openedUrls.length === 1, `opened=${openedUrls.length}`);
  if (openedUrls.length > 0) {
    const url = openedUrls[0];
    const decoded = decodeURIComponent(url.split('text=')[1] || '');
    check('WhatsApp linki wa.me formatındadır', url.startsWith('https://wa.me/?text=') || /^https:\/\/wa\.me\/\d+\?text=/.test(url));
    check(
      'WhatsApp mesajı bütün form məlumatlarını ehtiva edir',
      decoded.includes('Aysel Məmmədova') &&
        decoded.includes('+994 50 123 45 67') &&
        decoded.includes('Praktiki sürücülük') &&
        decoded.includes('Fərdi dərslər') &&
        decoded.includes('Axşam dərsləri ilə maraqlanıram.'),
      decoded.replace(/\n/g, ' | '),
    );
  }
  check('Uğur mesajı göstərilir', await successBanner.isVisible());
  await runAxe(page, 'state-contact-success');
  const fallback = successBanner.getByRole('link', { name: /WhatsApp açılmadı/ });
  check('WhatsApp açılmadıqda ehtiyat link var', (await fallback.count()) === 1 && (await fallback.getAttribute('href')) === openedUrls[0]);
  check('Form serverə heç bir məlumat göndərmir (yalnız wa.me açılır)', openedUrls.every((url) => url.startsWith('https://wa.me/')));
  check('Form interaksiyalarında konsol xətası yoxdur', errors.length === 0, errors.slice(0, 3).join(' || '));
  await page.screenshot({ path: path.join(outputDir, 'desktop', 'contact-success-1440.png'), fullPage: false });
  await page.close();
}

// ---------------------------------------------------------------------------
// 7) Onlayn imtahan axını
// ---------------------------------------------------------------------------
{
  const page = await desktopContext.newPage();
  page.setDefaultTimeout(15000);
  const errors = [];
  await attachErrorListeners(page, errors);
  const correctIndexes = [0, 1, 2, 2, 2, 0, 1, 1, 2, 1];

  await loadRoute(page, '/online-imtahan');
  check('İmtahan başlanğıc ekranı göstərilir', await page.getByRole('button', { name: 'Testə başla' }).isVisible());
  await page.getByRole('button', { name: 'Testə başla' }).click();
  await page.waitForSelector('#exam-question-heading');
  await runAxe(page, 'state-exam-active');
  check('İlk sual göstərilir', (await page.locator('#exam-question-heading').textContent())?.includes('Qırmızı işıqfor'));
  const progress = page.getByRole('progressbar', { name: 'Testin gedişatı' });
  check('Sual sayğacı 1 / 10 göstərir', (await progress.getAttribute('aria-valuetext')) === 'Sual 1 / 10');
  const timerBefore = await page.locator('[aria-label^="Qalan vaxt"]').getAttribute('aria-label');
  await page.waitForTimeout(1200);
  const timerAfter = await page.locator('[aria-label^="Qalan vaxt"]').getAttribute('aria-label');
  check('Geri sayım işləyir', timerBefore !== timerAfter, `${timerBefore} → ${timerAfter}`);
  check('Dörd cavab variantı var', (await page.locator('label:has(input[type="radio"])').count()) === 4);

  await page.locator('label:has(input[type="radio"])').first().click();
  check('Cavab seçmək mümkündür', await page.locator('input[type="radio"]').first().isChecked());
  await page.getByRole('button', { name: 'Növbəti sual' }).click();
  await page.waitForTimeout(150);
  check('Növbəti suala keçid işləyir', (await progress.getAttribute('aria-valuetext')) === 'Sual 2 / 10');
  await page.getByRole('button', { name: 'Əvvəlki' }).click();
  await page.waitForTimeout(150);
  check('Əvvəlki suala qayıdanda cavab saxlanılır', await page.locator('input[type="radio"]').first().isChecked());
  await page.getByRole('button', { name: 'Növbəti sual' }).click();

  await page.getByRole('button', { name: 'Testi vaxtından əvvəl bitir' }).click();
  const finishDialog = page.getByRole('dialog', { name: 'Testi bitirmək istəyirsiniz?' });
  await finishDialog.waitFor({ state: 'visible' });
  check('Vaxtından əvvəl bitirmə təsdiq dialoqu göstərilir', (await finishDialog.textContent())?.includes('9 sual cavabsız qalıb'));
  await finishDialog.getByRole('button', { name: 'Davam et' }).click();
  await finishDialog.waitFor({ state: 'hidden' });
  check('Davam et testə qaytarır', (await progress.getAttribute('aria-valuetext')) === 'Sual 2 / 10');
  await page.getByRole('button', { name: 'Testi vaxtından əvvəl bitir' }).click();
  await finishDialog.waitFor({ state: 'visible' });
  await finishDialog.getByRole('button', { name: 'Testi bitir' }).click();
  await page.waitForSelector('text=Cavabların təhlili');
  await page.waitForTimeout(200);
  const resultsTop = await page.locator('#exam-panel').evaluate((el) => Math.round(el.getBoundingClientRect().top));
  check('Nəticə paneli header altında tam görünüşə gəlir', resultsTop >= 70 && resultsTop <= 160, `top=${resultsTop}`);
  const firstResultText = await page.locator('main').innerText();
  check('Nəticə faizi hesablanır (1 doğru → 10%)', firstResultText.includes('10%'));
  check('Düzgün/səhv/cavabsız statistikası göstərilir', firstResultText.includes('Düzgün') && firstResultText.includes('Cavabsız'));
  check('Cavab təhlili 10 sual üçün göstərilir', (await page.locator('details').count()) === 10);
  await page.getByRole('button', { name: /^Səhvlər/ }).click();
  check('Səhv filtri 9 sual göstərir', (await page.locator('details').count()) === 9);
  await page.getByRole('button', { name: /^Düzgünlər/ }).click();
  check('Düzgün filtri 1 sual göstərir', (await page.locator('details').count()) === 1);
  await page.screenshot({ path: path.join(outputDir, 'desktop', 'exam-results-1440.png'), fullPage: false });
  await runAxe(page, 'state-exam-results');

  await page.getByRole('button', { name: 'Yenidən başla' }).click();
  await page.waitForSelector('#exam-question-heading');
  await page.waitForTimeout(200);
  const restartTop = await page.locator('#exam-panel').evaluate((el) => Math.round(el.getBoundingClientRect().top));
  check('Yenidən başladıqda sual paneli görünüşə gəlir', restartTop >= 70 && restartTop <= 160, `top=${restartTop}`);
  check('Yenidən başla testi sıfırlayır', (await progress.getAttribute('aria-valuetext')) === 'Sual 1 / 10' && !(await page.locator('input[type="radio"]').first().isChecked()));
  await page.waitForTimeout(1100);
  const restartedTimer = await page.locator('[aria-label^="Qalan vaxt"]').getAttribute('aria-label');
  check('Yenidən başladıqda taymer yenilənir', /Qalan vaxt: (09:5[5-9]|10:00)/.test(restartedTimer || ''), String(restartedTimer));

  for (let index = 0; index < correctIndexes.length; index += 1) {
    await page.locator(`label:has(input[type="radio"][value="${correctIndexes[index]}"])`).click();
    if (index < correctIndexes.length - 1) {
      await page.getByRole('button', { name: 'Növbəti sual' }).click();
      await page.waitForTimeout(60);
    } else {
      await page.getByRole('button', { name: 'Nəticəni gör' }).click();
    }
  }
  await page.waitForSelector('text=Əla nəticə!');
  const perfectText = await page.locator('main').innerText();
  check('Bütün doğru cavablarla 100% nəticə alınır', perfectText.includes('100%') && perfectText.includes('10 / 10 sual düzgün cavablandırıldı'));
  check('100% nəticədə izahlar göstərilir', (await page.locator('details').count()) === 10);
  await page.getByRole('button', { name: /^Səhvlər/ }).click();
  check('100% nəticədə səhv filtri boş vəziyyəti göstərir', (await page.getByText('Bu filtrə uyğun sual yoxdur.').count()) === 1);
  check('İmtahan interaksiyalarında konsol xətası yoxdur', errors.length === 0, errors.slice(0, 3).join(' || '));
  await page.close();
}

// ---------------------------------------------------------------------------
// 8) 404 səhifəsi və statik meta faylları
// ---------------------------------------------------------------------------
{
  const page = await desktopContext.newPage();
  const expected404Errors = [];
  await attachErrorListeners(page, expected404Errors);
  const response = await page.goto(siteUrl + '/movcud-olmayan-sehife', { waitUntil: 'networkidle' });
  await page.waitForSelector('main h1');
  check('Naməlum route 404 statusu qaytarır', response?.status() === 404, String(response?.status()));
  check('404 səhifəsi Azərbaycanca göstərilir', (await page.locator('main h1').textContent()) === 'Yoldan azdınız?');
  check('404 səhifəsində noindex meta var', (await page.locator('meta[name="robots"]').getAttribute('content')) === 'noindex,follow');
  check('404 səhifəsində naviqasiya düymələri işləkdir', (await page.getByRole('link', { name: /Ana səhifəyə qayıt/ }).count()) >= 1);
  await page.close();

  const aboutHtml = await (await fetch(siteUrl + '/kurs-haqqinda')).text();
  check('Statik HTML unikal title daşıyır', aboutHtml.includes('<title>Kurs haqqında | SS.555 Sürücülük Dərsləri</title>'));
  check('Statik HTML unikal description və canonical daşıyır', aboutHtml.includes('tədris fəlsəfəsi') && aboutHtml.includes('rel="canonical" href="' + publicSiteUrl + '/kurs-haqqinda"'));
  check('Statik HTML OG image absolyut URL-dir', aboutHtml.includes('property="og:image" content="' + publicSiteUrl + '/images/og-cover.jpg"'));
  const examsHtml = await (await fetch(siteUrl + '/online-imtahan')).text();
  check(
    'İmtahan route-unun statik meta-sı unikaldır',
    examsHtml.includes('<title>Onlayn imtahan – biliklərini yoxla | SS.555 Sürücülük Dərsləri</title>'),
  );
  const sitemap = await (await fetch(siteUrl + '/sitemap.xml')).text();
  const sitemapLocCount = (sitemap.match(/<loc>/g) || []).length;
  check(
    `Sitemap bütün ${seoRoutes.length} route-u əhatə edir`,
    sitemapLocCount === seoRoutes.length,
    `locs=${sitemapLocCount}`,
  );
  const robots = await (await fetch(siteUrl + '/robots.txt')).text();
  check('robots.txt sitemap-ə istinad edir', robots.includes('Sitemap: ' + publicSiteUrl + '/sitemap.xml'));

  const homeHtml = await (await fetch(siteUrl + '/')).text();
  check(
    'Build asset URL-ləri base yolu ilə uyğundur',
    homeHtml.includes(`${basePrefix}/assets/`) &&
      homeHtml.includes(`${basePrefix}/favicon.ico`) &&
      homeHtml.includes(`${basePrefix}/favicon-32x32.png`) &&
      homeHtml.includes(`${basePrefix}/favicon-16x16.png`) &&
      homeHtml.includes(`${basePrefix}/favicon.svg`) &&
      homeHtml.includes(`${basePrefix}/apple-touch-icon.png`) &&
      homeHtml.includes(`${basePrefix}/android-chrome-192x192.png`) &&
      homeHtml.includes(`${basePrefix}/android-chrome-512x512.png`) &&
      homeHtml.includes(`${basePrefix}/site.webmanifest`),
    `basePrefix=${basePrefix || '/'}`,
  );
  check(
    'Statik OG image URL-i ictimai site URL-i ilə uyğundur',
    homeHtml.includes('property="og:image" content="' + publicSiteUrl + '/images/og-cover.jpg"'),
  );
  const manifestResponse = await fetch(siteUrl + '/site.webmanifest');
  const manifest = await manifestResponse.json();
  check(
    'Rəsmi loqo əsaslı favicon və manifest ikonları əlçatandır',
    manifestResponse.ok &&
      manifest.icons.every((icon) => !icon.src.endsWith('.svg')) &&
      manifest.icons.some((icon) => icon.src === 'android-chrome-192x192.png' && icon.sizes === '192x192') &&
      manifest.icons.some((icon) => icon.src === 'android-chrome-512x512.png' && icon.sizes === '512x512'),
    manifest.icons.map((icon) => icon.src).join(', '),
  );
  const iconFiles = [
    'favicon-32x32.png',
    'favicon-16x16.png',
    'apple-touch-icon.png',
    'android-chrome-192x192.png',
    'android-chrome-512x512.png',
    'favicon.svg',
  ];
  const iconStatuses = await Promise.all(
    iconFiles.map(async (file) => (await fetch(`${siteUrl}/${file}`)).status),
  );
  check('Bütün favicon faylları 200 cavabı qaytarır', iconStatuses.every((status) => status === 200), iconStatuses.join(', '));
}

// ---------------------------------------------------------------------------
// Nəticələr
// ---------------------------------------------------------------------------
fs.writeFileSync(
  path.join(outputDir, 'reports', 'verification-report.json'),
  JSON.stringify(
    {
      generatedAt: new Date().toISOString(),
      baseUrl: siteUrl,
      basePath: basePrefix || '/',
      publicSiteUrl,
      viewportChecks: { desktop: '1440x1000', laptop: '1024x768', tablet: '768x1024', mobile: '390x844', smallMobile: '320x720' },
      totalChecks: checks.length,
      passed: checks.filter((entry) => entry.ok).length,
      failed: failures,
      axe: axeSummary,
      screenshotsDir: outputDir,
    },
    null,
    2,
  ),
  'utf8',
);

const seriousAxe = Object.entries(axeSummary).flatMap(([route, violations]) =>
  violations
    .filter((violation) => violation.impact === 'serious' || violation.impact === 'critical')
    .map((violation) => ({ route, ...violation })),
);

console.log('\n--- NƏTİCƏ ---');
console.log(`Keçən yoxlama: ${checks.filter((entry) => entry.ok).length} / ${checks.length}`);
console.log(`Uğursuz yoxlama: ${failures.length}`);
console.log(`Ciddi axe pozuntusu: ${seriousAxe.length}`);
if (seriousAxe.length > 0) console.log(JSON.stringify(seriousAxe, null, 2));

await desktopContext.close();
await browser.close();
await new Promise((resolve) => server.close(resolve));
process.exitCode = failures.length > 0 ? 1 : 0;
