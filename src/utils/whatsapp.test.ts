import { describe, expect, it } from 'vitest';
import { buildWhatsAppUrl } from './whatsapp';

describe('WhatsApp linki', () => {
  it('nömrə varsa, birbaşa söhbət linki yaradır', () => {
    const url = buildWhatsAppUrl('Salam!', '994 50 123 45 67');
    expect(url).toBe('https://wa.me/994501234567?text=Salam!');
  });

  it('nömrə yoxdursa, mesajı hazır saxlayan ümumi link yaradır', () => {
    const url = buildWhatsAppUrl('Salam, SS.555!', '');
    expect(url.startsWith('https://wa.me/?text=')).toBe(true);
    expect(decodeURIComponent(url.split('text=')[1])).toBe('Salam, SS.555!');
  });
});
