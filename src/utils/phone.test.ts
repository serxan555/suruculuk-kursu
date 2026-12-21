import { describe, expect, it } from 'vitest';
import { extractAzNational, formatAzPhone, isValidAzPhone, normalizeAzPhone } from './phone';

describe('Azərbaycan telefon nömrəsi util-ləri', () => {
  it('beynəlxalq formatı qəbul edir', () => {
    expect(isValidAzPhone('+994 50 123 45 67')).toBe(true);
    expect(normalizeAzPhone('+994 50 123 45 67')).toBe('+994501234567');
    expect(formatAzPhone('+994501234567')).toBe('+994 50 123 45 67');
  });

  it('yerli və ölkə kodu olmayan formatları qəbul edir', () => {
    expect(extractAzNational('050 123 45 67')).toBe('501234567');
    expect(extractAzNational('994501234567')).toBe('501234567');
    expect(extractAzNational('50-123-45-67')).toBe('501234567');
  });

  it('natamam və yanlış nömrələri rədd edir', () => {
    expect(isValidAzPhone('')).toBe(false);
    expect(isValidAzPhone('+994 50 123 45')).toBe(false);
    expect(isValidAzPhone('+994 00 123 45 67')).toBe(false);
    expect(isValidAzPhone('telefon')).toBe(false);
  });

  it('uyğunsuz dəyəri dəyişmədən qaytarır', () => {
    expect(formatAzPhone('123')).toBe('123');
    expect(normalizeAzPhone('123')).toBeNull();
  });
});
