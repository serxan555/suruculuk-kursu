import { describe, expect, it } from 'vitest';
import {
  THEME_STORAGE_KEY,
  applyModeToDocument,
  createModeStore,
  readSavedMode,
  resolveMode,
  toggleMode,
} from './themeMode';

const storageWith = (value: string | null) => ({
  getItem: (key: string) => (key === THEME_STORAGE_KEY ? value : null),
});

describe('tema rejimi', () => {
  it('seçim yoxdursa sistemin rejimini götürür', () => {
    expect(resolveMode(null, true)).toBe('dark');
    expect(resolveMode(null, false)).toBe('light');
  });

  it('yadda saxlanmış seçim sistemdən üstündür', () => {
    expect(resolveMode('light', true)).toBe('light');
    expect(resolveMode('dark', false)).toBe('dark');
  });

  it('yalnız light / dark dəyərlərini qəbul edir', () => {
    expect(readSavedMode(storageWith('dark'))).toBe('dark');
    expect(readSavedMode(storageWith('light'))).toBe('light');
    expect(readSavedMode(storageWith(null))).toBeNull();
    expect(readSavedMode(storageWith('purple'))).toBeNull();
    expect(readSavedMode(null)).toBeNull();
  });

  it('localStorage əlçatan deyilsə seçim yox kimi davranır', () => {
    const broken = {
      getItem: () => {
        throw new Error('SecurityError');
      },
    };
    expect(readSavedMode(broken)).toBeNull();
  });

  it('rejimi əksinə çevirir', () => {
    expect(toggleMode('light')).toBe('dark');
    expect(toggleMode('dark')).toBe('light');
  });

  it('rejimi html elementinə data-theme və color-scheme kimi yazır', () => {
    const root = { dataset: {}, style: {} } as unknown as HTMLElement;
    applyModeToDocument('dark', root);
    expect(root.dataset.theme).toBe('dark');
    expect(root.style.colorScheme).toBe('dark');
  });
});

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (key: string) => data[key] ?? null,
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

function osQuery(matches: boolean) {
  let fire: (event: { matches: boolean }) => void = () => undefined;
  return {
    matches,
    addEventListener: (_type: 'change', listener: (event: { matches: boolean }) => void) => {
      fire = listener;
    },
    change: (dark: boolean) => fire({ matches: dark }),
  };
}

describe('tema anbarı', () => {
  it('seçim olmadan sistem rejimindən başlayır və yaddaşa yazmır', () => {
    const storage = memoryStorage();
    expect(createModeStore(storage, osQuery(true)).get()).toBe('dark');
    expect(createModeStore(storage, osQuery(false)).get()).toBe('light');
    expect(storage.data).toEqual({});
  });

  it('dəyişiklik yadda saxlanılır və yenidən yükləmədən sonra sistemdən üstün olur', () => {
    const storage = memoryStorage();
    const first = createModeStore(storage, osQuery(true));
    first.set(toggleMode(first.get()));
    expect(first.get()).toBe('light');
    expect(storage.data).toEqual({ [THEME_STORAGE_KEY]: 'light' });

    const afterReload = createModeStore(storage, osQuery(true));
    expect(afterReload.get()).toBe('light');
  });

  it('sistem rejimi dəyişəndə seçimsiz izləyir, seçim varsa toxunmur', () => {
    const free = osQuery(false);
    const changes: string[] = [];
    const store = createModeStore(memoryStorage(), free, (mode) => changes.push(mode));
    let notified = 0;
    store.subscribe(() => {
      notified += 1;
    });
    free.change(true);
    expect(store.get()).toBe('dark');
    expect(changes).toEqual(['dark']);
    expect(notified).toBe(1);

    const pinned = osQuery(false);
    const chosen = createModeStore(memoryStorage({ [THEME_STORAGE_KEY]: 'light' }), pinned);
    pinned.change(true);
    expect(chosen.get()).toBe('light');
  });

  it('başqa tabdakı seçimi reload vasitəsilə qəbul edir', () => {
    const storage = memoryStorage();
    const store = createModeStore(storage, osQuery(false));
    storage.setItem(THEME_STORAGE_KEY, 'dark');
    store.reload();
    expect(store.get()).toBe('dark');
  });
});
