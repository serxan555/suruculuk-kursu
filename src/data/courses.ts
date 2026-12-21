import type { Course } from '../types';

export const courses: Course[] = [
  {
    slug: 'nazari-hazirliq',
    number: '01',
    title: 'Nəzəri hazırlıq',
    description:
      'Yol hərəkəti qaydalarını və təhlükəsizlik əsaslarını aydın, ardıcıl şəkildə öyrənin.',
    image: '/images/theory-classroom.webp',
    imageAlt: 'Təlim zalında sıralanmış stullar — illüstrativ görüntü',
    highlights: ['Yol hərəkəti qaydaları', 'Yol nişanları', 'İmtahan suallarına hazırlıq'],
    href: '/telim-proqrami#nazari-hazirliq',
  },
  {
    slug: 'praktiki-surus',
    number: '02',
    title: 'Praktiki sürüş',
    description:
      'Avtomobillə tanışlıqdan şəhər daxilində inamlı idarəetməyə qədər tədricən irəliləyin.',
    image: '/images/practical-steering.webp',
    imageAlt: 'Sükan üzərində iki əl — illüstrativ görüntü',
    highlights: [
      'Avtomobilin idarə edilməsi',
      'Şəhər daxilində sürmə',
      'Parklanma və real yol təcrübəsi',
    ],
    href: '/telim-proqrami#praktiki-surus',
  },
  {
    slug: 'imtahana-hazirliq',
    number: '03',
    title: 'İmtahana hazırlıq',
    description:
      'Nəzəri və praktiki imtahana aydın hədəflərlə, səhvləri təhlil edərək hazırlaşın.',
    image: '/images/exam-prep.webp',
    imageAlt: 'Üzərində “TO DO” yazılmış planşet — illüstrativ görüntü',
    highlights: ['Nəzəri imtahan təkrarı', 'Praktiki imtahan hazırlığı', 'Səhvlərin təhlili'],
    href: '/telim-proqrami#imtahana-hazirliq',
  },
];
