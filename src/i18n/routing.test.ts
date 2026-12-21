import { describe, expect, it } from 'vitest';
import {
  getLocaleFromPath,
  getLocaleSwitchPath,
  getPageKey,
  pageRoutes,
} from './routing';

describe('iki dilli marşrutlaşdırma', () => {
  it('dili URL prefiksinə görə müəyyən edir', () => {
    expect(getLocaleFromPath('/')).toBe('az');
    expect(getLocaleFromPath('/kurs-haqqinda')).toBe('az');
    expect(getLocaleFromPath('/ru')).toBe('ru');
    expect(getLocaleFromPath('/ru/kontakty/')).toBe('ru');
    expect(getLocaleFromPath('/rux')).toBe('az');
  });

  it('hər iki dilin bütün səhifələrini tanıyır', () => {
    for (const locale of ['az', 'ru'] as const) {
      for (const key of Object.keys(pageRoutes[locale]) as Array<keyof typeof pageRoutes.az>) {
        expect(getPageKey(pageRoutes[locale][key], locale)).toBe(key);
      }
    }
    expect(getPageKey('/movcud-olmayan')).toBeNull();
    expect(getPageKey('/ru/movcud-olmayan')).toBeNull();
  });

  it('dil dəyişdirərkən qarşılıqlı səhifəni, parametrləri və anchor-u qoruyur', () => {
    expect(getLocaleSwitchPath('/telim-proqrami', '?kurs=meslehet', '#nazari-hazirliq', 'ru')).toBe(
      '/ru/uchebnaya-programma?kurs=meslehet#nazari-hazirliq',
    );
    expect(getLocaleSwitchPath('/ru/kontakty', '', '#qeydiyyat', 'az')).toBe('/elaqe#qeydiyyat');
    expect(getLocaleSwitchPath('/ru/naməlum', '?x=1', '', 'az')).toBe('/?x=1');
    expect(getLocaleSwitchPath('/naməlum', '', '', 'ru')).toBe('/ru');
  });
});
