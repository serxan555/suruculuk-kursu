# SS.555 Sürücülük Dərsləri — vebsayt

SS.555 üçün React, TypeScript və Tailwind CSS ilə hazırlanmış premium, çoxsəhifəli, telefonlarda da masaüstü kompozisiyanı qoruyan və SEO-uyğun sürücülük kursu vebsaytı. Vizual stil referans dizayna əsaslanır: tünd gön rəngli header, neon yaşıl vurğular, ağ Ford Fusion olan kinematik hero və təmiz, kart əsaslı bölmələr.

Hədəf GitHub Pages ünvanı: **https://serxan555.github.io/suruculuk-kursu/**

![SS.555 ana səhifə — desktop](docs/screenshots/home-desktop.png)

![SS.555 ana səhifə — mobil](docs/screenshots/home-mobile.png)

Digər ekran görüntüləri: [Kurs haqqında](docs/screenshots/about-desktop.png), [Təlim proqramı](docs/screenshots/programs-desktop.png), [Təlimçilər](docs/screenshots/instructors-desktop.png), [Rəylər](docs/screenshots/testimonials-desktop.png), [Onlayn imtahan](docs/screenshots/exam-desktop.png), [İmtahan nəticəsi](docs/screenshots/exam-results-desktop.png), [Əlaqə](docs/screenshots/contact-desktop.png), [Qeydiyyat uğuru](docs/screenshots/contact-success-desktop.png), [Naviqasiya hover effekti](docs/screenshots/home-nav-hover.png).

## Xüsusiyyətlər

- 7 tam işlək səhifə + Azərbaycanca 404 səhifəsi
- İki dil: Azərbaycanca (`az`, əsas) və Rusca (`ru`) — header və mobil menyuda `AZ / RU` keçidi, hər səhifə üçün qarşılıqlı `hreflang`, iki dilli statik metadata və sitemap
- Referans dizayna söykənən tünd gön / ağ / neon yaşıl dizayn sistemi
- Ağ Ford Fusion, yanıb-sönən farlar və Bakı mənzərəsi olan hero (referans görüntüdən təmizlənmiş foto hissə)
- Sticky header və aktiv səhifə indikatoru; telefon və planşetlərdə 1128px masaüstü düzən ekrana sığdırılır, həmin cihazlarda yan boşluqlar 16px-ə qədər kiçilir; dar masaüstü pəncərələrində isə hamburger menyu işləyir
- Rəsmi SS.555 loqosu: şəffaf vektor (SVG) emblem header və footer-də — ağ plitə, padding və border-radius yoxdur; yazısız emblem isə brauzer tabında, Apple/Android ikonlarında və manifestdə
- Header naviqasiyasında video referansı əsasında hover/focus effekti: hover olunan bölməyə sürüşən neon “pill”, mətnin decode animasiyası və yumşaq ripple dalğası; eyni decode effekti bütün mətnli düymələrdə (PrimaryButton, SecondaryButton, mobil menyu, dil dəyişdirici, kart CTA-ları və imtahan filtrləri) klaviatura fokusu ilə də işləyir
- DemoGastro-dakı kimi gündüz / gecə rejimi: header-də və mobil menyuda iki ikonlu açar, seçim `localStorage`-da saxlanılır, ilk açılışda sistem mövzusuna uyğunlaşır, dəyişiklik View Transitions API ilə klik nöqtəsindən dairəvi açılır (1500 ms); `prefers-reduced-motion` aktiv olduqda ani keçid edir
- “Bizi YouTubedən izləyin” bölməsi: rəsmi YouTube kanalından 3 real dərs videosu, “Ətraflı” düyməsi və kanal linki
- Real əlaqə məlumatları: telefon → WhatsApp, e-poçt, Instagram profili, ünvan → Google Maps; iş saatları bölməsi yoxdur
- Bütün səhifələrdə sabit WhatsApp əlaqə düyməsi
- Validasiyalı qeydiyyat formu: məlumatlar serverə yazılmır, WhatsApp-da hazır mesaj kimi açılır
- Tam frontend-də işləyən nümunə imtahan: 10 sual, 4 variant, geri sayım, əvvəlki/növbəti, nəticə faizi, düzgün/səhv/cavabsız təhlili, filtrlər və yenidən başlama
- Təlimçi kartları və ətraflı profil modalı (hazırda dürüst placeholder məlumatlarla)
- Rəy karuseli və video rəy placeholder-ləri — real rəy və reytinq olmadan ulduz/reytinq göstərilmir
- Instagram feed inteqrasiyası üçün hazır serverless endpoint və təmiz fallback qalereya
- Hər route üçün unikal statik `title`, `description`, canonical, Open Graph/Twitter meta, `sitemap.xml`, `robots.txt`
- GitHub Pages layihə səhifəsi üçün hazır: `/suruculuk-kursu/` base yolu, `BrowserRouter` basename, hər route üçün `index.html`, `404.html` fallback və avtomatik GitHub Actions deploy workflow-u
- `prefers-reduced-motion`, skip link, semantik başlıq iyerarxiyası, fokus halqaları, modal fokus tələsi
- Route əsaslı code splitting (`React.lazy`) və lokal WebP fotoşəkillər

## Texnologiya

| Paket | Versiya | Rol |
| --- | --- | --- |
| React | 19.3.1 | UI |
| TypeScript | 5.9.3 | Tip təhlükəsizliyi |
| Vite | 7.3.8 | Dev server və production build |
| Tailwind CSS | 4.3.5 | Dizayn sistemi |
| React Router DOM | 7.18.8 | SPA marşrutlaşdırması |
| Lucide React | 1.94.0 | İkonlar |
| Fontsource | Manrope + Plus Jakarta Sans | Lokal dəyişən şriftlər |
| Vitest | 4.1.12 | Unit testlər |
| Playwright Core + axe-core | 1.66.1 / 4.14.1 | Brauzer və accessibility yoxlamaları |

## Sürətli başlanğıc

Tələb olunan: Node.js 22+ (test edilib: 24.18.0) və npm.

```bash
npm install
npm run dev
```

Dev server (kök ünvan): `http://localhost:5173/`.

Production yoxlaması:

```bash
npm run build
npm run preview
```

`.env.production` faylı GitHub Pages üçün `VITE_SITE_URL=https://serxan555.github.io/suruculuk-kursu` və `VITE_BASE_PATH=/suruculuk-kursu/` dəyərlərini saxlayır. Ona görə production preview ünvanı: **http://localhost:4173/suruculuk-kursu/**.

`npm run build` əmri əvvəlcə TypeScript yoxlaması aparır, sonra Vite build və statik SEO fayllarını yaradır. Nəticə `dist/` qovluğundadır və GitHub Pages-ə olduğu kimi yerləşdirilə bilər.

Digər əmrlər:

```bash
npm run typecheck      # tsc --noEmit
npm test               # 47 unit test
npm run verify:ui      # production build üzərində Chrome + axe yoxlaması (base yolu avtomatik oxunur)
```

> `verify:ui` skripti `.env.production`-dakı base yolu və site URL-i oxuyur, statik serveri həmin alt-yolda qaldırır və bütün route-ları orada yoxlayır. Windows-da Chrome-un standart yolundan istifadə edir: `C:\Program Files\Google\Chrome\Application\chrome.exe`. Başqa mühitdə həmin dəyəri `scripts/verify-ui.mjs` faylında yeniləyin. Yoxlama nəticəsi `verification-output/reports/verification-report.json`, ekran görüntüləri isə `verification-output/` altında saxlanılır.

## Səhifələr

Aşağıdakı route-lar saytın öz kökünə nisbətəndir. GitHub Pages-də tam ünvan `https://serxan555.github.io/suruculuk-kursu` + route şəklindədir (məsələn, `https://serxan555.github.io/suruculuk-kursu/telim-proqrami`).

| Route | Səhifə | Əsas məzmun |
| --- | --- | --- |
| `/` | Ana səhifə | Hero, 4 üstünlük kartı, 3 əsas kurs kartı, “Niyə SS.555?”, təlimçi bölməsi, rəy karuseli, Instagram qalereyası, qeydiyyat CTA-sı, footer |
| `/kurs-haqqinda` | Kurs haqqında | “SS.555 – Güvənli sürücülüyün ünvanı”, missiya və fəlsəfə, seçim səbəbləri, fərdi yanaşma, metodika, təhsil mühiti |
| `/telim-proqrami` | Təlim proqramı | Nəzəri hazırlıq, praktiki sürücülük, imtahana hazırlıq, açıq placeholder sahələri, FAQ |
| `/telimciler` | Təlimçilər | Peşəkar təlimçi kartları, ətraflı profil modalı, tədris keyfiyyətləri |
| `/reyler` | Rəylər | Şəffaflıq qeydi, rəy karuseli, video rəy placeholder-ləri, rəy paylaşma CTA-sı |
| `/online-imtahan` | Onlayn imtahan | İnteraktiv nümunə test, nəticə ekranı, cavab təhlili, filtrlər, yenidən başlama |
| `/elaqe` | Əlaqə və qeydiyyat | Qeydiyyat formu, WhatsApp/telefon/Instagram kanalları, iş saatları və xəritə placeholder-ləri |
| `*` | 404 | “Yoldan azdınız?” səhifəsi, `noindex` meta və ana səhifəyə qayıtma |

## İki dillilik (AZ / RU)

Sayt Azərbaycan (`az`, əsas dil) və Rus (`ru`) dillərində işləyir. Azərbaycan dilindəki mövcud ünvanlar dəyişməyib; rus versiyası `/ru` prefiksi və rusdilli slug-larla ayrıca ünvanlara sahibdir. Header-də və mobil menyuda yerləşən `AZ / RU` düymələri cari səhifənin qarşı dildəki ünvanına keçid edir, axtarış parametrlərini (`?kurs=...`) və anchor-u (`#qeydiyyat`, `#nazari-hazirliq` və s.) qoruyur.

| Səhifə | Azərbaycanca | Rusca |
| --- | --- | --- |
| Ana səhifə | `/` | `/ru` |
| Kurs haqqında | `/kurs-haqqinda` | `/ru/o-kurse` |
| Təlim proqramı | `/telim-proqrami` | `/ru/uchebnaya-programma` |
| Təlimçilər | `/telimciler` | `/ru/instruktory` |
| Rəylər | `/reyler` | `/ru/otzyvy` |
| Onlayn imtahan | `/online-imtahan` | `/ru/onlayn-ekzamen` |
| Əlaqə və qeydiyyat | `/elaqe` | `/ru/kontakty` |

- UI mətnləri `src/i18n/locales/az.ts` və `src/i18n/locales/ru.ts` fayllarındadır. `ru.ts` Azərbaycanca kataloqun `Messages` tipi ilə yoxlanılır — yeni açar əlavə edərkən hər iki faylı yeniləyin.
- Kurs, proqram, təlimçi, YouTube, Instagram, imtahan sualları və qeydiyyat seçimləri `src/data/*` fayllarında `Record<Locale, ...>` strukturundadır; hər məzmunun `az` və `ru` variantı var.
- Form validasiya xətaları, WhatsApp hazır mesajı, imtahan nəticəsi rəyləri, `title`/`description`, `og:locale`, `hreflang`, `x-default`, JSON-LD `inLanguage` və statik sitemap hər iki dil üçün ayrıca yaradılır.
- SEO mənbəyi `src/data/seo.json`-dur: hər səhifənin `locale` və `page` sahələri onun qarşı dildəki cütü ilə əlaqələndirir. `npm run build` 14 statik HTML (7 AZ + 7 RU), `404.html`, `sitemap.xml` və `robots.txt` yaradır.
- Dil URL-dən müəyyən olunur (`src/i18n/routing.ts`); `SeoManager` həm ilkin statik HTML-də, həm də SPA keçidlərində `<html lang>`, canonical və alternativ linkləri yeniləyir.

## Layihə strukturu

```text
src/
  assets/                 # (lazım olduqda lokal import aktivləri)
  components/
    layout/               # Header, Footer, PageHero, SiteLayout, SEO/Scroll idarəçiləri
    common/               # Logo, PageContainer, SectionTitle, Primary/SecondaryButton, ThemeToggle, CtaBand, Breadcrumb, ikonlar
    home/                 # HeroSection, BenefitCard, CourseCard, WhyChooseSection, FeaturedInstructor, InstagramGallery
    courses/              # ProgramSection
    instructors/          # InstructorCard, InstructorProfileDialog
    testimonials/         # TestimonialCard, TestimonialCarousel, VideoPlaceholderCard
    exam/                 # ExamStartCard, ExamRunner, ExamFinishDialog, ExamResults
    contact/              # RegistrationForm, MapPlaceholder
  config/                 # site.ts, navigation.ts (dilə görə naviqasiya)
  data/                   # hər iki dildə məzmun: benefits, courses, programs, instructors, testimonials, examQuestions, registration, instagram, youtube, seo.json
  i18n/                   # routing.ts (AZ/RU ünvanları), index.ts (useI18n, formatMessage), locales/az.ts, locales/ru.ts
  hooks/                  # useExam, useInstagramFeed, useLockBodyScroll, useModal, useScrolled
  pages/                  # 7 əsas səhifə + NotFoundPage
  styles/index.css        # Tailwind v4 theme, komponent sinifləri, animasiyalar
  types/                  # TypeScript interfeysləri
  utils/                  # phone, validation, whatsapp, exam, assetPath, cn, themeMode, themeReveal + unit testlər
  App.tsx, main.tsx, vite-env.d.ts
public/                   # favicon-lar, rəsmi loqo (images/brand), OG cover, WebP fotoşəkillər, manifest, redirect/header faylları
api/instagram.js          # Vercel serverless Instagram feed endpoint-i (token serverdə qalır)
scripts/                  # statik SEO generatoru və brauzer yoxlama skripti
.github/workflows/deploy-pages.yml  # GitHub Pages avtomatik deploy
.env.production           # GitHub Pages ünvanı və base yolu
```

## Dizayn sistemi

Əsas tokenlər `src/styles/index.css` daxilindədir:

| Token | Dəyər | İstifadə |
| --- | --- | --- |
| `navy-950` | `#041D3B` | Header, footer, tünd səthlər |
| `navy-900` | `#062B55` | Referans əsas gön rəng |
| `navy-700` | `#0C3B6B` | Vurğu mətnləri |
| `neon-500` | `#63E600` | CTA, aktiv naviqasiya, vurğular |
| `surface` | `#F5F8FC` | Səhifə fonu |
| `ink` | `#0B2543` | Əsas mətn |
| `muted` | `#52657C` | İkincil mətn |
| `--font-display` | Plus Jakarta Sans Variable | Başlıqlar |
| `--font-sans` | Manrope Variable | Bədən mətni |

Düymələr: `PrimaryButton` (neon, əsas hərəkət), `SecondaryButton` (`outline`, `light`, `navy` variantları). Bütün interaktiv elementlərdə minimum 44–50 px hədəf ölçüsü, klaviatura fokus halqası və hover keçidləri var.

## Konfiqurasiya

`.env.production` faylı GitHub Pages ünvanı və base yolu ilə hazır gəlir. Real əlaqə məlumatları `src/config/site.ts` daxilində standart dəyərlər kimi saxlanılır; onları dəyişmək üçün GitHub repository-sinin Variables bölməsindən və ya lokal `.env.local` faylından istifadə edin. `.env.local` git-ə əlavə olunmur. `VITE_SITE_URL` və `VITE_BASE_PATH` dəyərlərini yalnız repo adı və ya domen dəyişdikdə `.env.production` daxilində yeniləyin.

| Dəyişən | Təyinat | Standart dəyər |
| --- | --- | --- |
| `VITE_SITE_URL` | Saytın tam ictimai ünvanı; repo yolu daxil (canonical, OG, sitemap üçün) | `.env.production`: `https://serxan555.github.io/suruculuk-kursu`; ümumi ehtiyat: `https://ss555.example` |
| `VITE_BASE_PATH` | Vite-ın asset və marşrut prefiksi | `.env.production`: `/suruculuk-kursu/`; dev-də: `/` |
| `VITE_WHATSAPP_NUMBER` | WhatsApp nömrəsi, yalnız rəqəmlər, beynəlxalq format | `994703030043` |
| `VITE_PHONE_NUMBER` | Saytda göstərilən telefon nömrəsi; klikləyəndə WhatsApp açılır | `+994 70 303 00 43` |
| `VITE_EMAIL` | E-poçt ünvanı; `mailto:` linki yaradır | `ssemedbeyli@gmail.com` |
| `VITE_INSTAGRAM_URL` | Rəsmi Instagram profil linki | `https://www.instagram.com/suruculuk_dersleri_ss.555/` |
| `VITE_ADDRESS` | Ünvan mətni | `Nizami mall, 1-ci mərtəbə` |
| `VITE_MAP_URL` | Ünvan və xəritə kartının yönləndiyi Google Maps linki | `https://maps.app.goo.gl/eez3GM2vAcmz1LoY6` |
| `VITE_YOUTUBE_URL` | Rəsmi YouTube kanalı linki | `https://www.youtube.com/@ss555suruculukkurslari` |
| `VITE_GOOGLE_MAPS_EMBED_URL` | İstəyə bağlı Google Maps embed URL-i | Boş — xəritə kartı Google Maps linkinə yönləndirir |
| `VITE_INSTAGRAM_FEED_ENDPOINT` | Feed JSON endpoint-i (məs. `/api/instagram`) | Tematik illüstrativ qalereya |

Build zamanı `VITE_SITE_URL` və `VITE_BASE_PATH` statik HTML fayllarına, asset URL-lərinə, `sitemap.xml` və `robots.txt` fayllarına da yazılır. Ona görə domeni və ya repo adını dəyişdikdən sonra `npm run build` əmrini yenidən işlədin.

## Qeydiyyat formu və WhatsApp

- Sahələr: ad/soyad, telefon, kurs, dərs formatı, əlavə mesaj, razılıq qutusu.
- Validasiya `src/utils/validation.ts` və `src/utils/phone.ts` daxilindədir; unit testlərlə əhatə olunub.
- Telefon nömrəsi `+994 XX XXX XX XX`, `0XX XXX XX XX`, `994XXXXXXXXX` formatlarında qəbul edilir və `+994 XX XXX XX XX` kimi formatlanır.
- Uğurlu göndərmə `window.open("https://wa.me/...")` ilə WhatsApp-ı açır. Məlumat heç bir serverə, bazaya və ya analitikaya göndərilmir.
- Brauzer popup-u bloklayarsa, uğur mesajındakı ehtiyat link yenidən cəhd etməyə imkan verir. Form məlumatları doldurulmuş şəkildə qalır.
- WhatsApp nömrəsi standart olaraq `+994 70 303 00 43` (`wa.me/994703030043`) təyin edilib. Saytdakı telefon nömrəsinə, üzən WhatsApp düyməsinə və qeydiyyat formasına klikləyəndə həmin nömrə ilə WhatsApp yazışması açılır.
- `/elaqe?kurs=praktiki-surus#qeydiyyat` kimi linklər formada kursu əvvəlcədən seçir.

## Placeholder məlumatlar və məzmunun redaktəsi

Bu layihədə uydurma biznes məlumatı, qiymət, müddət, rəy və ya reytinq yoxdur. Aşağıdakı yerlər məzmun hazır olduqca redaktə üçün nəzərdə tutulub:

| Məlumat | Fayl |
| --- | --- |
| Təlimçi adları, foto, təcrübə, kateqoriya, bio | `src/data/instructors.ts` — `photoUrl`-ə real şəkil yolu verin, `isPlaceholder: false` edin, `fullName`/`displayName`/`title`/`experience`/`bio`/`approach`/`categories` sahələrini doldurun |
| Tələbə rəyləri | `src/data/testimonials.ts` — yalnız razılıq alınmış real rəyləri əlavə edin. `rating` və `videoUrl` yalnız real məlumat olduqda göstərilir |
| Proqram kateqoriyası, müddəti, qiyməti | `src/data/programs.ts` — hər proqramın `facts` massivindəki `pending: true` sahələrini real məlumatla əvəz edin |
| Nümunə imtahan sualları | `src/data/examQuestions.ts` — rəsmi, təsdiqlənmiş sual bankı əldə olunduqda dəyişdirin; “nümunə test” qeydini və izahları yeniləyin |
| Əlaqə, e-poçt, ünvan, xəritə, YouTube | `.env.local`, GitHub Actions Variables və ya birbaşa `src/config/site.ts` |
| YouTube dərsləri | `src/data/youtube.ts` — kanaldan seçilmiş 3 video; thumbnail-lər `public/images/youtube/` qovluğundadır |
| Route meta başlıqları və təsvirləri | `src/data/seo.json` |
| Instagram fallback qalereyası | `src/data/instagram.ts` və `public/images/` |
| Loqo | Rəsmi SS.555 loqosu: şəffaf SVG emblem (`public/images/brand/ss555-emblem.svg` — boz + brend qırmızısı `#851C00`, `ss555-emblem-light.svg` — tünd səthlər üçün ağ + `#851C00`), 1x/2x PNG fallback-lər. `src/components/common/Logo.tsx` `<picture>` ilə SVG + `srcset` istifadə edir; favicon-lar `public/favicon.svg`, `favicon-16x16.png`, `favicon-32x32.png`, `apple-touch-icon.png`, `android-chrome-192x192.png`, `android-chrome-512x512.png` fayllarındadır |

### Instagram feed inteqrasiyası

Saytın müştəri tərəfi token saxlamır. `api/instagram.js` Vercel serverless funksiyası `INSTAGRAM_ACCESS_TOKEN` (və istəyə görə `INSTAGRAM_USER_ID`) mühit dəyişənləri ilə Instagram Graph API-dən son 6 paylaşımı qaytarır.

**GitHub Pages statik hostinqdir və `api/instagram.js` faylını işlətməyə bilməz.** Buna görə GitHub Pages deployunda iki seçim var:

1. **Feed-siz (standart):** heç nə etmək lazım deyil; qalereya avtomatik “Nümunə vizual” işarəli tematik illüstrativ görüntüləri göstərir.
2. **Real feed ilə:** `api/instagram.js` funksiyasını ayrıca Vercel/Cloudflare Worker kimi serverless mühitdə yerləşdirin, tokeni orada server mühit dəyişəni kimi saxlayın və GitHub repository Variables bölməsində `VITE_INSTAGRAM_FEED_ENDPOINT` dəyərini həmin endpoint-in tam HTTPS ünvanı ilə təyin edin (CORS icazəsi ilə).

Endpoint əlçatan olmadıqda və ya konfiqurasiya edilmədikdə qalereya yenə illüstrativ görüntülərə keçir. Feed gələndə isə real paylaşımlar, caption və permalink-lərlə göstərilir.

## SEO və performans

- `index.html` baza metadata-sını və `DrivingSchool` JSON-LD-sini saxlayır.
- `scripts/generate-static-meta.mjs` hər route üçün `dist/<route>/index.html` yaradır: unikal title, description, canonical, Open Graph/Twitter, robots.
- `dist/sitemap.xml`, `dist/robots.txt` və `dist/404.html` build zamanı avtomatik yaradılır.
- Bütün məzmun Azərbaycan və Rus dillərindədir; hər səhifənin `lang` (`az`/`ru`), `og:locale` (`az_AZ`/`ru_RU`), qarşılıqlı `hreflang` və `x-default` (az) dəyərləri var.
- Şəkillər WebP formatındadır, ölçüləri əvvəlcədən optimallaşdırılıb; ekran xaricindəki şəkillər `loading="lazy"` istifadə edir.
- Route komponentləri `React.lazy` ilə ayrı-ayrı JS chunk-lara bölünür; əsas bundle təxminən 104 kB gzip-dir.
- Şriftlər lokal təqdim olunur (xarici Google Fonts sorğusu yoxdur).

## Accessibility

- Semantik `header`, `nav`, `main`, `footer`, `section`, `article` elementləri; hər səhifədə bir `h1`.
- “Məzmuna keç” skip link-i, əsas məzmuna fokus keçidi.
- Mobil menyu və modal pəncərələr: `role="dialog"`, `aria-modal`, Escape ilə bağlanma, Tab/Shift+Tab fokus dövrü, bağlananda fokusun qaytarılması, arxa plan sürüşməsinin bloklanması.
- Header naviqasiyası və mətnli düymələr: hover/focus zamanı dekorativ mətn animasiyası ekran oxuyucusundan gizlədilir, elementin əlçatan adı dəyişməz qalır və aktiv səhifədə `aria-current="page"` saxlanılır.
- Form: `label` əlaqələri, `aria-invalid`, `aria-describedby`, xəta mətnləri, uğur üçün `role="status"`.
- Test: radio qrupları, klaviatura ilə seçim, `aria-live` sual elanı, `progressbar` atributları, nəticələrə avtomatik fokus.
- `prefers-reduced-motion` aktiv olduqda animasiyalar və hamar sürüşmə söndürülür.
- Yoxlama: 7 səhifə + mobil menyu + naviqasiya hover halı + təlimçi modalı + form uğur halı + imtahan aktiv/nəticə hallarında axe-core (WCAG 2.0/2.1 A/AA) — ciddi və ya kritik pozuntu yoxdur.

## Yoxlama nəticələri

Son production build üzrə nəticə: **306 / 306 brauzer yoxlaması keçdi** (`/suruculuk-kursu/` alt-yolunda), **47 / 47 unit test keçdi**, 14 səhifə/vəziyyət üzrə axe-core yoxlamasında **0 pozuntu**. Aktual nəticə üçün `verification-output/reports/verification-report.json`, `unit-tests.log` və `verify.log` fayllarına baxın.

İki dillilik üzrə ayrıca brauzer yoxlaması: **411 / 411** — bütün 14 səhifədə `lang`, `title`, `description`, canonical, `hreflang`, `og:locale`, JSON-LD, axe-core, şəkillər və daxili linklər; `AZ ↔ RU` keçidi, rus dilində onlayn imtahan, qeydiyyat/WhatsApp mesajı, təlimçi modalı, mobil menyu və 1536–320 px ölçülərdə başlıq/overflow yoxlamaları. Nəticə: `verification-output/reports/i18n-verification-report.json`.

Yoxlama əhatəsi:

- bütün route-lar üzrə meta, H1, aktiv naviqasiya, linklər, düymələr, şəkillər;
- 1440, 1024, 768, 390 və 320 px ölçülərində horizontal overflow, əsas məzmun və görünən elementlər;
- telefon emulyasiyasında 1128px masaüstü viewport, görünən masaüstü naviqasiya, 16px yan boşluqlar və üfüqi sürüşmənin olmaması;
- dar masaüstü pəncərəsində (800px) mobil menyunun açılması, linklə naviqasiya, Escape ilə bağlanma, fokus;
- header naviqasiyasında hover effekti: neon pill-in hərəkəti, decode animasiyası, ripple, klaviatura fokusu və maus çıxdıqdan sonra aktiv bölməyə qayıtma;
- əsas/köməkçi və xüsusi düymələrdə hover/focus decode effekti: animasiya zamanı ölçünün dəyişməməsi, maus çıxanda mətnin ilkin formasına qayıtması və `prefers-reduced-motion` dəstəyi;
- təlimçi modalı, fokusun qaytarılması, body kilidi;
- rəy karuseli, real reytinq olmadığı halda reytinq göstərilməməsi;
- proqram anchor-larının sticky header altında düzgün açılması;
- YouTube bölməsi: 3 real dərs kartı, thumbnail-lər, “Ətraflı” düyməsinin kanala yönlənməsi;
- əlaqə məlumatları: telefon → WhatsApp (`994703030043`), e-poçt, Instagram, ünvan/xəritə → Google Maps və iş saatlarının olmaması;
- loqo: header/footer-də şəffaf SVG, 48–64px hündürlük, `object-fit: contain`, ağ fon/padding/radius olmaması, 1x/2x `srcset` və bütün favicon linkləri;
- qeydiyyat formunun boş/yanlış/düzgün halları, prefilled kurs, telefon formatı, WhatsApp linkinin tərkibi, serverə məlumat getməməsi;
- imtahanın başlaması, cavab seçimi, naviqasiya, erkən bitirmə dialoqu, nəticə hesablanması, filtrlər, yenidən başlama və 100% nəticə ssenarisi;
- 404 statusu, statik HTML metadata-sı, sitemap və robots.txt.
- Azərbaycanca və Rusca bütün səhifələr, iki dilli metadata/`hreflang`, dil dəyişdiricisi və rusdilli form/imtahan ssenariləri.
- `/suruculuk-kursu/` alt-yolunda bütün asset, favicon, manifest, daxili link və OG URL-lərinin base yolu ilə uyğunluğu.

## GitHub Pages-də yerləşdirmə (əsas üsul)

Hədəf: **https://serxan555.github.io/suruculuk-kursu/** — yəni GitHub istifadəçisi `serxan555`, repository adı `suruculuk-kursu`.

Layihədə artıq aşağıdakılar hazırdır:

- `.env.production`: `VITE_SITE_URL=https://serxan555.github.io/suruculuk-kursu`, `VITE_BASE_PATH=/suruculuk-kursu/`.
- `.github/workflows/deploy-pages.yml`: `main`/`master` branchinə hər push zamanı `npm ci` → `npm run build` → GitHub Pages artifact upload və deploy.
- Bütün şəkil/asset yolları `VITE_BASE_PATH` ilə qurulur; `BrowserRouter` uyğun `basename` ilə işləyir; hər route üçün ayrıca statik `index.html` və `404.html` fallback yaradılır.
- `public/.nojekyll` faylı GitHub Pages-in Jekyll emalını söndürür.

### Addım-addım

1. GitHub-da `suruculuk-kursu` adlı repository yaradın (istifadəçi: `serxan555`).
2. Layihəni həmin repository-nin `main` branchinə push edin:

   ```bash
   git init
   git add .
   git commit -m "SS.555 vebsaytı — GitHub Pages deploy"
   git branch -M main
   git remote add origin https://github.com/serxan555/suruculuk-kursu.git
   git push -u origin main
   ```

3. Repository-də **Settings → Pages → Build and deployment → Source** bölməsində **GitHub Actions** seçin. Bu, Pages saytını ilk dəfə əl ilə aktivləşdirən bir addımdır; workflow deploy-u ondan sonra avtomatik edir.
4. **Actions** tabında “Deploy to GitHub Pages” workflow-unun tamamlanmasını gözləyin. Deploy bitdikdən sonra sayt **https://serxan555.github.io/suruculuk-kursu/** ünvanında açılır.
5. İstəyə bağlı olaraq **Settings → Secrets and variables → Actions → Variables** bölməsində bu dəyişənləri əlavə edin:

   `VITE_WHATSAPP_NUMBER`, `VITE_PHONE_NUMBER`, `VITE_EMAIL`, `VITE_INSTAGRAM_URL`, `VITE_MAP_URL`, `VITE_YOUTUBE_URL`, `VITE_ADDRESS`, `VITE_GOOGLE_MAPS_EMBED_URL`, `VITE_INSTAGRAM_FEED_ENDPOINT`.

   Hər dəyişiklikdən sonra Actions tabından workflow-u yenidən işə salın və ya yeni commit push edin.

Lokal olaraq GitHub Pages build-ini yoxlamaq üçün:

```bash
npm run build
npm run preview
# http://localhost:4173/suruculuk-kursu/
```

`npm run dev` isə development rejimində kök ünvanda (`http://localhost:5173/`) işləyir, çünki `.env.production` yalnız production build/preview zamanı oxunur.

### Xüsusi domen və ya başqa repo adı

- Başqa repo adı: `.env.production` və workflow-dakı `VITE_BASE_PATH` / `VITE_SITE_URL` dəyərlərini uyğunlaşdırın.
- Xüsusi domen (məsələn `https://ss555.az`): `.env.production` və workflow-da `VITE_SITE_URL=https://ss555.az`, `VITE_BASE_PATH=/` yazın, GitHub Pages-də custom domain qurun və `public/CNAME` faylına domeni əlavə edin.

### GitHub Pages-də nələr işləyir, nələr işləmir?

| Funksiya | GitHub Pages-də vəziyyət |
| --- | --- |
| Bütün səhifələr, marşrutlar, refresh, 404 | İşləyir: base yolu, statik route HTML-ləri və `404.html` fallback |
| Qeydiyyat formu → WhatsApp | İşləyir: tam frontend, backend tələb etmir |
| Onlayn imtahan, karusel, modal, mobil menyu | İşləyir: tam frontend |
| SEO meta, sitemap, robots.txt | İşləyir: build zamanı statik yaradılır |
| Instagram feed serverless endpoint | GitHub Pages-də işləmir; fallback qalereya işləyir. Real feed üçün endpoint-i başqa serverless mühitdə yerləşdirin |
| Google Maps, WhatsApp, e-poçt, Instagram, YouTube dərsləri | İşləyir: xarici link/iframe kimi |

## Alternativ hostinq

### Vercel

1. Layihəni Vercel-ə import edin (Framework Preset: Vite).
2. Build Command: `npm run build`; Output Directory: `dist`.
3. Kök domenlə yerləşdirirsinizsə, `.env.production`-dakı GitHub Pages dəyərlərini üstələyən `VITE_BASE_PATH=/` və `VITE_SITE_URL=https://your-domain.com` dəyərlərini Environment Variables bölməsində təyin edin.
4. İstəyə görə Instagram üçün `INSTAGRAM_ACCESS_TOKEN` əlavə edin və `VITE_INSTAGRAM_FEED_ENDPOINT=/api/instagram` yazın.

`vercel.json` clean URL-ləri, SPA fallback-ını, API xaric route-ların `index.html`-ə yönlənməsini, statik aktiv keşləməsini və təhlükəsizlik header-lərini tənzimləyir. `api/instagram.js` avtomatik serverless funksiya kimi işə düşür.

### Netlify / digər statik hostinq

- Build əmri: `npm run build`, publish qovluğu: `dist`. Kök domen üçün `VITE_BASE_PATH=/` və `VITE_SITE_URL=https://your-domain.com` təyin edin.
- `public/_redirects` (`/* /index.html 200`) və `public/_headers` avtomatik olaraq `dist`-ə kopyalanır.
- Digər hostinqdə SPA fallback-ı `404.html`-ə və ya `index.html`-ə yönəldin. Route qovluqlarındakı `index.html` faylları statik metadata üçün hazırdır.

## Foto və lisenziya qeydləri

- **Hero və Open Graph görüntüsü**: istifadəçi tərəfindən təqdim edilmiş referans dizayn ekran görüntüsündən hazırlanmışdır; mətn hissəsi kənarlaşdırılıb, avtomobil, Bakı mənzərəsi və işıqlar saxlanılıb. Layihə sahibinin bu görüntüdən istifadə hüququna malik olduğu nəzərdə tutulur.
- **Rəsmi SS.555 loqosu**: layihə sahibi tərəfindən təqdim edilmişdir; yüksək keyfiyyətli emblem vektorlaşdırılıb (vtracer) və header/footer üçün şəffaf SVG, tab və cihaz ikonları üçün yazısız emblem variantları hazırlanıb.
- **YouTube dərs thumbnailləri**: SS.555-ın rəsmi YouTube kanalından (`@ss555suruculukkurslari`) götürülmüş real video şəkilləridir; videolar `fKL3GGVokjc`, `ctO1G1zDqBk` və `x7BWdeFAusk` ID-ləri ilə bağlanır.
- **Pexels** (Pexels License — https://www.pexels.com/license/): foto ID-ləri 6817008, 19477337, 29402560, 7718755, 35865324, 36765684, 8199166. Saytda “illüstrativ görüntü” və ya “nümunə vizual” kimi açıq işarələniblər.
- **Unsplash** (Unsplash License — https://unsplash.com/license): `photo-1762097359744-061e6282c656` (qalereyada illüstrativ kadr).
- **Şriftlər**: Manrope və Plus Jakarta Sans — SIL Open Font License; Fontsource vasitəsilə lokal yerləşdirilib.
- **İkonlar**: Lucide (ISC lisenziyası); WhatsApp və Instagram işarələri üçün xüsusi SVG-lər `src/components/common/` altındadır.

Bütün illüstrativ fotoşəkilləri canlıya çıxmazdan əvvəl kursun real fotoşəkilləri ilə əvəz etmək tövsiyə olunur. Real təlimçi və tələbə şəkilləri yalnız onların razılığı ilə yerləşdirilməlidir.

## Canlıya çıxmazdan əvvəl yoxlama siyahısı

- [ ] GitHub repository `serxan555/suruculuk-kursu` adı ilə yaradılıb, `Settings → Pages → Source: GitHub Actions` seçilib və workflow uğurla tamamlanıb.
- [ ] Sayt `https://serxan555.github.io/suruculuk-kursu/` ünvanında açılır; dərin linkdə refresh (məsələn `/telim-proqrami`) işləyir.
- [ ] İstifadəçi/org və ya repo adı fərqlidirsə, `.env.production` və workflow-dakı URL/base dəyərləri yenilənib.
- [x] Real telefon/WhatsApp nömrəsi, e-poçt, Instagram, ünvan, Google Maps linki və YouTube kanalı tətbiq olunub.
- [ ] YouTube kanalındakı dərslər yeniləndikcə `src/data/youtube.ts` siyahısı aktuallaşdırılıb.
- [ ] Təlimçi məlumatları/fotoşəkilləri və proqram kateqoriya/müddət/qiymət dəyərləri doldurulub.
- [ ] Real, razılıq alınmış rəylər və video rəylər əlavə edilib (və ya bölmənin placeholder vəziyyəti saxlanılıb).
- [ ] Nümunə imtahan sualları rəsmi sual bankı ilə əvəz edilib və ya nümunə qeydi saxlanılıb.
- [ ] İllüstrativ fotoşəkillər real kurs fotoşəkilləri ilə əvəz edilib.
- [x] Rəsmi SS.555 loqosu header/footer-də və favicon-larda tətbiq olunub.
- [ ] Formun WhatsApp-a yönləndirdiyi real cihazda yoxlanılıb.
- [x] `npm run build`, `npm test` və `npm run verify:ui` uğurla tamamlanıb.
