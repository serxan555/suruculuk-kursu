import { siteConfig } from '../config/site';
import { getMessages, type Locale } from '../i18n';

export function getWhatsAppMessages(locale: Locale = 'az') {
  return getMessages(locale).whatsapp;
}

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
