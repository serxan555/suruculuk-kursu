import type { Locale } from '../i18n/routing';
import type { Instructor } from '../types';

/**
 * Nümunə / placeholder məlumatlar.
 * Real təlimçi məlumatları və fotoşəkilləri yalnız təsdiqləndikdən sonra əlavə edin.
 * Hər iki dil eyni `id` və `code` dəyərlərini istifadə edir.
 */
export const instructors: Record<Locale, Instructor[]> = {
  az: [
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
  ],
  ru: [
    {
      id: 'telimci-01',
      code: 'T01',
      displayName: 'Профиль инструктора 01',
      fullName: 'Имя и фамилия будут добавлены',
      title: 'Профессиональный инструктор по вождению',
      experienceLabel: 'Опыт',
      experience: 'Информация об опыте будет добавлена',
      bio: 'Образование инструктора, профессиональный опыт и подход к обучению будут представлены в этом разделе. Информация будет опубликована после подтверждения школой.',
      approach:
        'Оценивать уровень подготовки ученика, опираться на сильные стороны и закреплять сложные темы дополнительными объяснениями.',
      categories: ['Категория будет добавлена'],
      photoUrl: null,
      isPlaceholder: true,
    },
    {
      id: 'telimci-02',
      code: 'T02',
      displayName: 'Профиль инструктора 02',
      fullName: 'Имя и фамилия будут добавлены',
      title: 'Профессиональный инструктор по вождению',
      experienceLabel: 'Опыт',
      experience: 'Информация об опыте будет добавлена',
      bio: 'Образование инструктора, профессиональный опыт и подход к обучению будут представлены в этом разделе. Информация будет опубликована после подтверждения школой.',
      approach:
        'Связывать теоретические знания с реальными дорожными ситуациями, разбирать ошибки без осуждения и постепенно развивать самостоятельность в принятии решений.',
      categories: ['Категория будет добавлена'],
      photoUrl: null,
      isPlaceholder: true,
    },
    {
      id: 'telimci-03',
      code: 'T03',
      displayName: 'Профиль инструктора 03',
      fullName: 'Имя и фамилия будут добавлены',
      title: 'Профессиональный инструктор по вождению',
      experienceLabel: 'Опыт',
      experience: 'Информация об опыте будет добавлена',
      bio: 'Образование инструктора, профессиональный опыт и подход к обучению будут представлены в этом разделе. Информация будет опубликована после подтверждения школой.',
      approach:
        'Планировать занятия с ясными целями, делать повторение полезным и развивать уверенность ученика вместе с безопасным поведением.',
      categories: ['Категория будет добавлена'],
      photoUrl: null,
      isPlaceholder: true,
    },
  ],
};
