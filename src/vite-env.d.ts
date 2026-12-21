/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string;
  readonly VITE_WHATSAPP_NUMBER?: string;
  readonly VITE_PHONE_NUMBER?: string;
  readonly VITE_INSTAGRAM_URL?: string;
  readonly VITE_EMAIL?: string;
  readonly VITE_MAP_URL?: string;
  readonly VITE_YOUTUBE_URL?: string;
  readonly VITE_GOOGLE_MAPS_EMBED_URL?: string;
  readonly VITE_ADDRESS?: string;
  readonly VITE_INSTAGRAM_FEED_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
