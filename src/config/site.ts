const env = import.meta.env;

const phoneNumber = env.VITE_PHONE_NUMBER?.trim() ?? '';
const phoneDigits = phoneNumber.replace(/\D/g, '');
const rawSiteUrl = (env.VITE_SITE_URL?.trim() || 'https://ss555.example').replace(/\/+$/, '');
const routerBase = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '');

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
    whatsappNumber: env.VITE_WHATSAPP_NUMBER?.trim() ?? '',
    phoneNumber,
    phoneHref: phoneDigits.length >= 7 ? `tel:+${phoneDigits}` : null,
    instagramUrl: env.VITE_INSTAGRAM_URL?.trim() ?? '',
    mapEmbedUrl: env.VITE_GOOGLE_MAPS_EMBED_URL?.trim() ?? '',
    businessHours: env.VITE_BUSINESS_HOURS?.trim() ?? '',
    address: env.VITE_ADDRESS?.trim() ?? '',
  },
  instagramFeedEndpoint: env.VITE_INSTAGRAM_FEED_ENDPOINT?.trim() ?? '',
} as const;

export const seoImage = '/images/og-cover.jpg';
