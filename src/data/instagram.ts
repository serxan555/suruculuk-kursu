export interface GalleryFallbackItem {
  id: string;
  image: string;
  alt: string;
  caption: string;
  position?: string;
}

/**
 * Instagram API konfiqurasiya olunmayanda göstərilən tematik, illüstrativ qalereya.
 * Bunlar real Instagram paylaşımları kimi təqdim olunmur.
 */
export const galleryFallback: GalleryFallbackItem[] = [
  {
    id: 'gallery-1',
    image: '/images/driving-student.webp',
    alt: 'Sükan arxasında gülümsəyən kursant — illüstrativ görüntü',
    caption: 'İlk inam anı',
  },
  {
    id: 'gallery-2',
    image: '/images/steering-portrait.webp',
    alt: 'Sükan üzərində iki əl — illüstrativ görüntü',
    caption: 'Praktikaya hazırlıq',
    position: 'center 38%',
  },
  {
    id: 'gallery-3',
    image: '/images/classroom-portrait.webp',
    alt: 'Təlim zalında sıralanmış stullar — illüstrativ görüntü',
    caption: 'Nəzəri dərsə doğru',
    position: 'center 45%',
  },
  {
    id: 'gallery-4',
    image: '/images/exam-prep.webp',
    alt: 'Planşetdə “TO DO” siyahısı — illüstrativ görüntü',
    caption: 'Planlı təkrar',
  },
  {
    id: 'gallery-5',
    image: '/images/driver-pov.webp',
    alt: 'Sürücü oturacağından idarəetmə panelinin görünüşü — illüstrativ görüntü',
    caption: 'Yola diqqət',
  },
  {
    id: 'gallery-6',
    image: '/images/planning.webp',
    alt: 'Fərdi plan quran tələbə — illüstrativ görüntü',
    caption: 'Fərdi yanaşma',
  },
];
