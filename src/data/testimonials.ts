import type { Locale } from '../i18n/routing';
import type { Testimonial } from '../types';

/**
 * Yalnız real, təsdiqlənmiş tələbə rəylərini buraya əlavə edin.
 * Nümunə və ya uydurma rəy yerləşdirməyin. Siyahı boş olduqda interfeys
 * dürüst "placeholder" kartlarını göstərir. Hər dil üçün ayrıca siyahı
 * saxlanılır, çünki rəy mətninin tərcüməsi və ya orijinalı göstərilə bilər.
 */
export const testimonials: Record<Locale, Testimonial[]> = {
  az: [],
  ru: [],
};
