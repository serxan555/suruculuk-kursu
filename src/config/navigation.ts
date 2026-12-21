import type { NavItem } from '../types';

export const mainNav: NavItem[] = [
  { label: 'Ana səhifə', to: '/', end: true },
  { label: 'Kurs haqqında', to: '/kurs-haqqinda' },
  { label: 'Təlim proqramı', to: '/telim-proqrami' },
  { label: 'Təlimçilər', to: '/telimciler' },
  { label: 'Rəylər', to: '/reyler' },
  { label: 'Əlaqə', to: '/elaqe' },
];

export const footerProgramLinks = [
  { label: 'Nəzəri hazırlıq', to: '/telim-proqrami#nazari-hazirliq' },
  { label: 'Praktiki sürücülük', to: '/telim-proqrami#praktiki-surus' },
  { label: 'İmtahana hazırlıq', to: '/telim-proqrami#imtahana-hazirliq' },
  { label: 'Onlayn imtahan', to: '/online-imtahan' },
];
