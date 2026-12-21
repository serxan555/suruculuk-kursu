import { siteConfig } from '../config/site';

export const whatsappMessages = {
  general: 'Salam! SS.555 Sürücülük Dərsləri haqqında məlumat almaq istəyirəm.',
  programs: 'Salam! SS.555-in təlim proqramı ilə maraqlanıram. Məlumat verə bilərsiniz?',
  review:
    'Salam! SS.555-da təhsil aldım və təcrübəmi paylaşmaq istəyirəm. Rəyimin yayımlanması qaydaları barədə məlumat verə bilərsiniz?',
} as const;

/**
 * WhatsApp click-to-chat linki qurur.
 * Nömrə konfiqurasiya olunmayıbsa, WhatsApp mesajı hazır açır və alıcının seçilməsini təklif edir.
 */
export function buildWhatsAppUrl(
  message: string,
  number: string = siteConfig.contact.whatsappNumber,
): string {
  const digits = number.replace(/\D/g, '');
  const query = `text=${encodeURIComponent(message)}`;
  return digits ? `https://wa.me/${digits}?${query}` : `https://wa.me/?${query}`;
}
