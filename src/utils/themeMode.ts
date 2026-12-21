import { useSyncExternalStore } from 'react';

export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'ss555_theme';
export const DARK_QUERY = '(prefers-color-scheme: dark)';

const THEME_COLORS: Record<ThemeMode, string> = {
  light: '#041d3b',
  dark: '#0b1322',
};

/** Minimum localStorage surface needed by the theme store (also easy to fake in tests). */
export interface ModeStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
}

/** Minimum matchMedia surface needed for following the operating-system preference. */
export interface DarkQuery {
  matches: boolean;
  addEventListener?(type: 'change', listener: (event: { matches: boolean }) => void): void;
}

/** Saved choice; missing, unavailable or malformed storage means "no saved choice". */
export function readSavedMode(
  storage: Pick<ModeStorage, 'getItem'> | null | undefined,
): ThemeMode | null {
  try {
    const value = storage?.getItem(THEME_STORAGE_KEY);
    return value === 'light' || value === 'dark' ? value : null;
  } catch {
    return null;
  }
}

/** An explicit choice wins; without one the site follows the operating system. */
export function resolveMode(saved: ThemeMode | null, systemDark: boolean): ThemeMode {
  return saved ?? (systemDark ? 'dark' : 'light');
}

export function toggleMode(mode: ThemeMode): ThemeMode {
  return mode === 'dark' ? 'light' : 'dark';
}

/** Mirrors the active mode on <html>: tokens via [data-theme] and native controls via color-scheme. */
export function applyModeToDocument(
  mode: ThemeMode,
  root: HTMLElement = document.documentElement,
): void {
  root.dataset.theme = mode;
  root.style.colorScheme = mode;
}

function applyThemeColorMeta(mode: ThemeMode): void {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', THEME_COLORS[mode]);
}

export interface ModeStore {
  get(): ThemeMode;
  set(mode: ThemeMode): void;
  reload(): void;
  subscribe(listener: () => void): () => void;
}

export function createModeStore(
  storage: ModeStorage | null,
  query: DarkQuery | null,
  onChange?: (mode: ThemeMode) => void,
): ModeStore {
  const listeners = new Set<() => void>();
  let current = resolveMode(readSavedMode(storage), query?.matches ?? false);

  const emit = (next: ThemeMode) => {
    if (next === current) return;
    current = next;
    onChange?.(next);
    listeners.forEach((listener) => listener());
  };

  // Until the visitor picks a mode explicitly, follow live OS day/night changes too.
  query?.addEventListener?.('change', (event) => {
    if (!readSavedMode(storage)) emit(resolveMode(null, event.matches));
  });

  return {
    get: () => current,
    set: (mode) => {
      try {
        storage?.setItem(THEME_STORAGE_KEY, mode);
      } catch {
        // Storage can be blocked (private mode); the mode still changes for this page view.
      }
      emit(mode);
    },
    reload: () => emit(resolveMode(readSavedMode(storage), query?.matches ?? false)),
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

// One shared store for the whole application.
const hasWindow = typeof window !== 'undefined';
const browserStorage = (() => {
  try {
    return hasWindow ? window.localStorage : null;
  } catch {
    return null;
  }
})();

const modeStore = createModeStore(
  browserStorage,
  hasWindow && window.matchMedia ? window.matchMedia(DARK_QUERY) : null,
  (mode) => {
    applyModeToDocument(mode);
    applyThemeColorMeta(mode);
  },
);

if (hasWindow) {
  applyModeToDocument(modeStore.get());
  applyThemeColorMeta(modeStore.get());
  window.addEventListener('storage', (event) => {
    if (event.key === THEME_STORAGE_KEY) modeStore.reload();
  });
}

export function useThemeMode(): [ThemeMode, (mode: ThemeMode) => void] {
  const mode = useSyncExternalStore(modeStore.subscribe, modeStore.get, modeStore.get);
  return [mode, modeStore.set];
}
