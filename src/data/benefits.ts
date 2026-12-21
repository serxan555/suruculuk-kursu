import { CalendarDays, CarFront, GraduationCap, UserRound } from 'lucide-react';
import type { Benefit } from '../types';

export const benefits: Benefit[] = [
  {
    title: 'Fərdi yanaşma',
    description: 'Təlim tempiniz hazırlıq səviyyənizə uyğun qurulur.',
    icon: UserRound,
  },
  {
    title: 'Praktiki məşğələlər',
    description: 'Nəzəriyyə real sükan arxasında tətbiq olunur.',
    icon: CarFront,
  },
  {
    title: 'Təcrübəli təlimçilər',
    description: 'Aydın izah edən, təkrarı vacib sayan müəllimlər.',
    icon: GraduationCap,
  },
  {
    title: 'Rahat dərs qrafiki',
    description: 'Dərs vaxtını həyat ritminizə uyğun planlaşdırın.',
    icon: CalendarDays,
  },
];
