import type { Locale } from '../i18n/routing';

export interface YouTubeLesson {
  id: string;
  label: string;
  title: string;
  topic: string;
  duration: string;
  thumbnail: string;
  url: string;
}

/** Rəsmi SS.555 YouTube kanalı. */
export const youtubeChannel = {
  name: 'SS.555 Sürücülük Dərsləri',
  url: 'https://www.youtube.com/@ss555suruculukkurslari',
  handle: '@ss555suruculukkurslari',
} as const;

/**
 * Kanalın "Videolar" bölməsindən seçilmiş real dərslər.
 * Başlıq və müddətlər YouTube metadata-sına əsaslanır; thumbnail-lər kanaldan götürülüb.
 */
export const youtubeLessons: Record<Locale, YouTubeLesson[]> = {
  az: [
    {
      id: 'fKL3GGVokjc',
      label: 'Dərs 15',
      title: 'Sürücülük vəsiqəsi imtahanlarına hazırlıq — Dərs 15',
      topic: 'Məlumatverici nişanlar',
      duration: '10:23',
      thumbnail: '/images/youtube/lesson-15.webp',
      url: 'https://www.youtube.com/watch?v=fKL3GGVokjc',
    },
    {
      id: 'ctO1G1zDqBk',
      label: 'Dərs 14',
      title: 'Sürücülük vəsiqəsi imtahanlarına hazırlıq — Dərs 14',
      topic: 'Məcburi hərəkət',
      duration: '8:49',
      thumbnail: '/images/youtube/lesson-14.webp',
      url: 'https://www.youtube.com/watch?v=ctO1G1zDqBk',
    },
    {
      id: 'x7BWdeFAusk',
      label: 'Sual-cavab',
      title: 'Sürücülük vəsiqəsi almaq üçün sual-cavab',
      topic: 'Sürücülük vəsiqəsi və imtahan sualları',
      duration: '10:49',
      thumbnail: '/images/youtube/lesson-qa.webp',
      url: 'https://www.youtube.com/watch?v=x7BWdeFAusk',
    },
  ],
  ru: [
    {
      id: 'fKL3GGVokjc',
      label: 'Урок 15',
      title: 'Подготовка к экзаменам на водительские права — урок 15',
      topic: 'Информационные знаки',
      duration: '10:23',
      thumbnail: '/images/youtube/lesson-15.webp',
      url: 'https://www.youtube.com/watch?v=fKL3GGVokjc',
    },
    {
      id: 'ctO1G1zDqBk',
      label: 'Урок 14',
      title: 'Подготовка к экзаменам на водительские права — урок 14',
      topic: 'Предписывающие знаки',
      duration: '8:49',
      thumbnail: '/images/youtube/lesson-14.webp',
      url: 'https://www.youtube.com/watch?v=ctO1G1zDqBk',
    },
    {
      id: 'x7BWdeFAusk',
      label: 'Вопрос-ответ',
      title: 'Вопросы и ответы о получении водительских прав',
      topic: 'Водительские права и экзаменационные вопросы',
      duration: '10:49',
      thumbnail: '/images/youtube/lesson-qa.webp',
      url: 'https://www.youtube.com/watch?v=x7BWdeFAusk',
    },
  ],
};
