/**
 * Vercel serverless funksiyası: Instagram feed-i tokeni müştəriyə göstərmədən qaytarır.
 *
 * Tələb olunan mühit dəyişənləri (Vercel → Project Settings → Environment Variables):
 *   INSTAGRAM_ACCESS_TOKEN — Instagram API ilə işləyən uzunömürlü access token
 *   INSTAGRAM_USER_ID      — seçimlidir; verilməzsə /me istifadə olunur
 *
 * Frontend tərəfində VITE_INSTAGRAM_FEED_ENDPOINT=/api/instagram təyin edin.
 * Token yalnız serverdə qalır; heç bir VITE_ dəyişəni kimi ekspozisiya olunmur.
 */
export default async function handler(request, response) {
  if (request.method !== 'GET') {
    response.setHeader('Allow', 'GET');
    response.status(405).json({ error: 'Yalnız GET metodu dəstəklənir.' });
    return;
  }

  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  const userId = process.env.INSTAGRAM_USER_ID?.trim();

  if (!token) {
    response.status(503).json({ error: 'Instagram inteqrasiyası hələ konfiqurasiya olunmayıb.' });
    return;
  }

  try {
    const url = new URL(
      userId
        ? `https://graph.instagram.com/${encodeURIComponent(userId)}/media`
        : 'https://graph.instagram.com/me/media',
    );
    url.searchParams.set('fields', 'id,caption,media_type,media_url,thumbnail_url,permalink');
    url.searchParams.set('limit', '6');
    url.searchParams.set('access_token', token);

    const upstream = await fetch(url, { headers: { Accept: 'application/json' } });
    if (!upstream.ok) {
      response.status(502).json({ error: 'Instagram feed-i hazırda əlçatan deyil.' });
      return;
    }

    const data = await upstream.json();
    const posts = (Array.isArray(data.data) ? data.data : [])
      .slice(0, 6)
      .map((post) => ({
        id: String(post.id),
        caption: typeof post.caption === 'string' ? post.caption : '',
        mediaType: post.media_type === 'VIDEO' || post.media_type === 'CAROUSEL_ALBUM'
          ? post.media_type
          : 'IMAGE',
        mediaUrl: post.media_url,
        thumbnailUrl: post.thumbnail_url,
        permalink: post.permalink,
      }))
      .filter((post) => typeof post.mediaUrl === 'string' && typeof post.permalink === 'string');

    response.setHeader('Cache-Control', 'public, s-maxage=900, stale-while-revalidate=3600');
    response.status(200).json({ posts });
  } catch {
    response.status(502).json({ error: 'Instagram feed-i yüklənərkən xəta baş verdi.' });
  }
}
