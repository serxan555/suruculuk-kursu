import type { Partner } from '../types';

/**
 * Partnyor loqoları təşkilatların rəsmi saytlarından götürülüb və lokal olaraq
 * `public/images/partners/` qovluğunda saxlanılır. Linklər təşkilatların rəsmi
 * saytlarına yönləndirir.
 */
export const partners: Partner[] = [
  {
    id: 'asan-xidmet',
    name: 'ASAN xidmət',
    url: 'https://asan.gov.az/',
    domain: 'asan.gov.az',
    logo: '/images/partners/asan-xidmet.svg',
    logoWidth: 160,
    logoHeight: 43,
    logoClassName: 'h-auto w-[150px] max-w-full',
  },
  {
    id: 'aztv',
    name: 'AzTV',
    url: 'https://www.aztv.az/',
    domain: 'aztv.az',
    logo: '/images/partners/aztv.svg',
    logoWidth: 183,
    logoHeight: 41,
    logoClassName: 'h-auto w-[154px] max-w-full',
  },
  {
    id: 'azad-azerbaycan-tv',
    name: 'Azad Azərbaycan TV',
    url: 'https://www.atv.az/',
    domain: 'atv.az',
    logo: '/images/partners/atv.png',
    logoWidth: 446,
    logoHeight: 454,
    logoClassName: 'h-[58px] w-auto max-w-full sm:h-[64px]',
  },
  {
    id: 'arb-tv',
    name: 'ARB TV',
    url: 'https://www.arbtv.az/',
    domain: 'arbtv.az',
    logo: '/images/partners/arb-tv.png',
    logoWidth: 278,
    logoHeight: 278,
    logoClassName: 'h-[54px] w-auto max-w-full sm:h-[58px]',
  },
  {
    id: 'ictimai-tv',
    name: 'İctimai TV',
    url: 'https://itv.az/',
    domain: 'itv.az',
    logo: '/images/partners/ictimai-tv.png',
    logoWidth: 213,
    logoHeight: 348,
    logoClassName: 'h-[62px] w-auto max-w-full sm:h-[70px]',
  },
  {
    id: 'radio-enerji',
    name: 'Radio Enerji 101.1 FM',
    url: 'https://enerjifm.az/',
    domain: 'enerjifm.az',
    logo: '/images/partners/radio-enerji.png',
    logoWidth: 341,
    logoHeight: 160,
    logoClassName: 'h-auto w-[144px] max-w-full sm:w-[152px]',
  },
];
