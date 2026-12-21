import type { Locale } from '../i18n/routing';
import type { Course } from '../types';

export const courses: Record<Locale, Course[]> = {
  az: [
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
  ],
  ru: [
    {
      slug: 'nazari-hazirliq',
      number: '01',
      title: 'Теоретическая подготовка',
      description:
        'Понятно и последовательно изучите правила дорожного движения и основы безопасности.',
      image: '/images/theory-classroom.webp',
      imageAlt: 'Ряды стульев в учебном зале — иллюстративное изображение',
      highlights: [
        'Правила дорожного движения',
        'Дорожные знаки',
        'Подготовка к экзаменационным вопросам',
      ],
      href: '/ru/uchebnaya-programma#nazari-hazirliq',
    },
    {
      slug: 'praktiki-surus',
      number: '02',
      title: 'Практическое вождение',
      description:
        'Постепенно двигайтесь от знакомства с автомобилем к уверенному управлению в городе.',
      image: '/images/practical-steering.webp',
      imageAlt: 'Две руки на руле — иллюстративное изображение',
      highlights: [
        'Управление автомобилем',
        'Вождение в городе',
        'Парковка и реальная дорожная практика',
      ],
      href: '/ru/uchebnaya-programma#praktiki-surus',
    },
    {
      slug: 'imtahana-hazirliq',
      number: '03',
      title: 'Подготовка к экзамену',
      description:
        'Готовьтесь к теоретическому и практическому экзамену с ясными целями и разбором ошибок.',
      image: '/images/exam-prep.webp',
      imageAlt: 'Планшет с надписью «TO DO» — иллюстративное изображение',
      highlights: [
        'Повторение теории к экзамену',
        'Подготовка к практическому экзамену',
        'Анализ ошибок',
      ],
      href: '/ru/uchebnaya-programma#imtahana-hazirliq',
    },
  ],
};
