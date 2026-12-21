export const courseOptions = [
  { value: 'nazari-hazirliq', label: 'Nəzəri hazırlıq' },
  { value: 'praktiki-surus', label: 'Praktiki sürücülük' },
  { value: 'imtahana-hazirliq', label: 'İmtahana hazırlıq' },
  { value: 'meslehet', label: 'Əmin deyiləm, məsləhət lazımdır' },
] as const;

export const formatOptions = [
  { value: 'ferdi', label: 'Fərdi dərslər' },
  { value: 'qrup', label: 'Qrup dərsləri' },
  { value: 'onlayn-nazari', label: 'Onlayn nəzəriyyə + praktiki' },
  { value: 'meslehet', label: 'Fərqi yoxdur, məsləhət lazımdır' },
] as const;

export type CourseValue = (typeof courseOptions)[number]['value'];
export type FormatValue = (typeof formatOptions)[number]['value'];
