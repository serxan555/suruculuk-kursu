const EXTERNAL_OR_HASH_PATH = /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i;

/**
 * `public/` qovluğundakı faylların URL-ni Vite-ın base yolu ilə qurur.
 * GitHub Pages layihə səhifələrində (`/SS555/`) şəkillər düzgün yüklənir.
 */
export function assetPath(
  path: string,
  base: string = import.meta.env.BASE_URL || '/',
): string {
  if (!path || EXTERNAL_OR_HASH_PATH.test(path)) return path;

  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  if (normalizedBase !== '/' && path.startsWith(normalizedBase)) return path;

  return `${normalizedBase}${path.replace(/^\/+/, '')}`;
}
