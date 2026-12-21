import type { Instructor } from '../types';

/**
 * Nümunə / placeholder məlumatlar.
 * Real təlimçi məlumatları və fotoşəkilləri yalnız təsdiqləndikdən sonra əlavə edin.
 * photoUrl: '/images/instructors/ad-soyad.webp' kimi yerli fayla və ya etibarlı CDN ünvanına yönəldilə bilər.
 */
export const instructors: Instructor[] = [
  {
    id: 'telimci-01',
    code: 'T01',
    displayName: 'Təlimçi profili 01',
    fullName: 'Ad, soyad əlavə olunacaq',
    title: 'Peşəkar sürücülük təlimçisi',
    experienceLabel: 'Təcrübə',
    experience: 'Təcrübə məlumatı əlavə olunacaq',
    bio: 'Təlimçinin təhsili, peşəkar təcrübəsi və tədris yanaşması bu bölmədə yer alacaq. Məlumatlar kurs tərəfindən təsdiqləndikdən sonra dərc olunacaq.',
    approach:
      'Tələbənin hazırlıq səviyyəsini qiymətləndirmək, güclü tərəfləri üzərində qurmaq və çətinlik yaradan mövzuları əlavə izahla möhkəmləndirmək.',
    categories: ['Kateqoriya əlavə olunacaq'],
    photoUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'telimci-02',
    code: 'T02',
    displayName: 'Təlimçi profili 02',
    fullName: 'Ad, soyad əlavə olunacaq',
    title: 'Peşəkar sürücülük təlimçisi',
    experienceLabel: 'Təcrübə',
    experience: 'Təcrübə məlumatı əlavə olunacaq',
    bio: 'Təlimçinin təhsili, peşəkar təcrübəsi və tədris yanaşması bu bölmədə yer alacaq. Məlumatlar kurs tərəfindən təsdiqləndikdən sonra dərc olunacaq.',
    approach:
      'Nəzəri biliyi real yol situasiyaları ilə əlaqələndirmək, səhvləri qınamadan təhlil etmək və müstəqil qərarverməni tədricən gücləndirmək.',
    categories: ['Kateqoriya əlavə olunacaq'],
    photoUrl: null,
    isPlaceholder: true,
  },
  {
    id: 'telimci-03',
    code: 'T03',
    displayName: 'Təlimçi profili 03',
    fullName: 'Ad, soyad əlavə olunacaq',
    title: 'Peşəkar sürücülük təlimçisi',
    experienceLabel: 'Təcrübə',
    experience: 'Təcrübə məlumatı əlavə olunacaq',
    bio: 'Təlimçinin təhsili, peşəkar təcrübəsi və tədris yanaşması bu bölmədə yer alacaq. Məlumatlar kurs tərəfindən təsdiqləndikdən sonra dərc olunacaq.',
    approach:
      'Dərsləri aydın hədəflərlə planlamaq, təkrarı faydalı etmək və tələbənin özünə inamını təhlükəsiz davranışla birlikdə inkişaf etdirmək.',
    categories: ['Kateqoriya əlavə olunacaq'],
    photoUrl: null,
    isPlaceholder: true,
  },
];
