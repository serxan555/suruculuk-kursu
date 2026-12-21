const env = import.meta.env;

const DEFAULT_WHATSAPP_NUMBER = '994703030043';
const DEFAULT_PHONE_NUMBER = '+994 70 303 00 43';
const DEFAULT_INSTAGRAM_URL = 'https://www.instagram.com/suruculuk_dersleri_ss.555/';
const DEFAULT_EMAIL = 'ssemedbeyli@gmail.com';
const DEFAULT_ADDRESS = 'Nizami mall, 1-ci mərtəbə';
const DEFAULT_MAP_URL = 'https://maps.app.goo.gl/eez3GM2vAcmz1LoY6';
const DEFAULT_YOUTUBE_URL = 'https://www.youtube.com/@ss555suruculukkurslari';

const phoneNumber = env.VITE_PHONE_NUMBER?.trim() || DEFAULT_PHONE_NUMBER;
const whatsappNumber = env.VITE_WHATSAPP_NUMBER?.trim() || DEFAULT_WHATSAPP_NUMBER;
const instagramUrl = env.VITE_INSTAGRAM_URL?.trim() || DEFAULT_INSTAGRAM_URL;
const email = env.VITE_EMAIL?.trim() || DEFAULT_EMAIL;
const addressOverride = env.VITE_ADDRESS?.trim() || '';
const address = addressOverride || DEFAULT_ADDRESS;
const mapUrl = env.VITE_MAP_URL?.trim() || DEFAULT_MAP_URL;
const youtubeUrl = env.VITE_YOUTUBE_URL?.trim() || DEFAULT_YOUTUBE_URL;
const rawSiteUrl = (env.VITE_SITE_URL?.trim() || 'https://ss555.example').replace(/\/+$/, '');
const routerBase = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

function extractInstagramHandle(url: string): string {
  try {
    const segment = new URL(url).pathname.split('/').filter(Boolean)[0];
    return segment ? `@${segment}` : 'Instagram';
  } catch {
    return 'Instagram';
  }
}

function resolveSiteUrl(): string {
  if (!routerBase || rawSiteUrl.endsWith(routerBase)) return rawSiteUrl;
  return `${rawSiteUrl}${routerBase}`;
}

export const siteConfig = {
  name: 'SS.555 Sürücülük Dərsləri',
  shortName: 'SS.555',
  tagline: 'Sürücülük Dərsləri',
  description:
    'SS.555 Sürücülük Dərslərində nəzəri hazırlıq, praktiki sürüş və imtahana hazırlıq. Peşəkar təlimçilərlə fərdi yanaşma.',
  // GitHub Pages layihə səhifəsi üçün site URL repo yolunu da ehtiva edir:
  // https://<istifadəçi>.github.io/<repo>/
  siteUrl: resolveSiteUrl(),
  contact: {
    whatsappNumber,
    phoneNumber,
    instagramUrl,
    instagramHandle: extractInstagramHandle(instagramUrl),
    email,
    address,
    /** Əgər mühit dəyişəni ilə ünvan verilibsə, hər iki dildə həmin dəyər göstərilir. */
    addressOverride,
    mapUrl,
    youtubeUrl,
    mapEmbedUrl: env.VITE_GOOGLE_MAPS_EMBED_URL?.trim() ?? '',
  },
  instagramFeedEndpoint: env.VITE_INSTAGRAM_FEED_ENDPOINT?.trim() ?? '',
} as const;

export const seoImage = '/images/og-cover.jpg';
