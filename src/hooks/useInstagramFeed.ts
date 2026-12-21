import { useEffect, useState } from 'react';
import { siteConfig } from '../config/site';
import type { InstagramPost } from '../types';

interface FeedState {
  status: 'idle' | 'loading' | 'ready' | 'error';
  posts: InstagramPost[];
}

function isHttpUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' || url.protocol === 'http:';
  } catch {
    return false;
  }
}

function normalizePost(raw: unknown): InstagramPost | null {
  if (!raw || typeof raw !== 'object') return null;
  const item = raw as Record<string, unknown>;
  const mediaType =
    item.mediaType === 'VIDEO' || item.mediaType === 'CAROUSEL_ALBUM' ? item.mediaType : 'IMAGE';
  const mediaUrl = item.mediaUrl ?? item.media_url;
  const thumbnailUrl = item.thumbnailUrl ?? item.thumbnail_url;
  const permalink = item.permalink;
  if (
    typeof item.id !== 'string' ||
    !isHttpUrl(mediaUrl) ||
    !isHttpUrl(permalink)
  ) {
    return null;
  }
  return {
    id: item.id,
    caption: typeof item.caption === 'string' ? item.caption : '',
    mediaType,
    mediaUrl,
    thumbnailUrl: isHttpUrl(thumbnailUrl) ? thumbnailUrl : undefined,
    permalink,
  };
}

/**
 * Konfiqurasiya olunmuş server tərəfli feed endpoint-indən son paylaşımları alır.
 * Endpoint təyin olunmayıbsa heç bir şəbəkə sorğusu göndərilmir.
 */
export function useInstagramFeed(): FeedState {
  const endpoint = siteConfig.instagramFeedEndpoint;
  const [state, setState] = useState<FeedState>(() => ({
    status: endpoint ? 'loading' : 'idle',
    posts: [],
  }));

  useEffect(() => {
    if (!endpoint) {
      setState({ status: 'idle', posts: [] });
      return;
    }
    const controller = new AbortController();
    setState({ status: 'loading', posts: [] });

    const load = async () => {
      try {
        const response = await fetch(endpoint, {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        });
        if (!response.ok) throw new Error(`Instagram feed: HTTP ${response.status}`);
        const data: unknown = await response.json();
        const rawPosts =
          data && typeof data === 'object' && Array.isArray((data as { posts?: unknown }).posts)
            ? (data as { posts: unknown[] }).posts
            : Array.isArray(data)
              ? data
              : [];
        const posts = rawPosts
          .map(normalizePost)
          .filter((post): post is InstagramPost => post !== null)
          .slice(0, 6);
        setState({ status: 'ready', posts });
      } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return;
        setState({ status: 'error', posts: [] });
      }
    };

    void load();
    return () => controller.abort();
  }, [endpoint]);

  return state;
}
