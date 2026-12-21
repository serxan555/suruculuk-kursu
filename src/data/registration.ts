import type { Locale } from '../i18n/routing';

export const courseOptions = {
  az: [
    { value: 'nazari-hazirliq', label: 'Nəzəri hazırlıq' },
    { value: 'praktiki-surus', label: 'Praktiki sürücülük' },
    { value: 'imtahana-hazirliq', label: 'İmtahana hazırlıq' },
    { value: 'meslehet', label: 'Əmin deyiləm, məsləhət lazımdır' },
  ],
  ru: [
    { value: 'nazari-hazirliq', label: 'Теоретическая подготовка' },
    { value: 'praktiki-surus', label: 'Практическое вождение' },
    { value: 'imtahana-hazirliq', label: 'Подготовка к экзамену' },
    { value: 'meslehet', label: 'Нужна помощь с выбором курса' },
  ],
} as const satisfies Record<Locale, ReadonlyArray<{ value: string; label: string }>>;

export const formatOptions = {
  az: [
    { value: 'ferdi', label: 'Fərdi dərslər' },
    { value: 'qrup', label: 'Qrup dərsləri' },
    { value: 'onlayn-nazari', label: 'Onlayn nəzəriyyə + praktiki' },
    { value: 'meslehet', label: 'Fərqi yoxdur, məsləhət lazımdır' },
  ],
  ru: [
    { value: 'ferdi', label: 'Индивидуальные занятия' },
    { value: 'qrup', label: 'Групповые занятия' },
    { value: 'onlayn-nazari', label: 'Онлайн-теория + практика' },
    { value: 'meslehet', label: 'Любой формат, нужна консультация' },
  ],
} as const satisfies Record<Locale, ReadonlyArray<{ value: string; label: string }>>;

export type CourseValue = (typeof courseOptions.az)[number]['value'];
export type FormatValue = (typeof formatOptions.az)[number]['value'];
