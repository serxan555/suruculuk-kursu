import type { Testimonial } from '../types';

/**
 * Yalnız real, təsdiqlənmiş tələbə rəylərini buraya əlavə edin.
 * Nümunə və ya uydurma rəy yerləşdirməyin. Siyahı boş olduqda interfeys
 * dürüst "placeholder" kartlarını göstərir.
 *
 * Nümunə obyekt:
 * {
 *   id: 'real-rey-01',
 *   name: 'Tələbənin adı',
 *   course: 'Praktiki sürücülük',
 *   quote: 'Təsdiqlənmiş rəy mətni',
 *   photoUrl: '/images/testimonials/ad.webp',
 *   rating: 5, // yalnız real reytinq varsa
 *   videoUrl: 'https://...', // yalnız real video varsa
 *   isVerified: true,
 * }
 */
export const testimonials: Testimonial[] = [];
