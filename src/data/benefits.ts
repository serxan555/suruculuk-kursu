import { CalendarDays, CarFront, GraduationCap, UserRound } from 'lucide-react';
import type { Locale } from '../i18n/routing';
import type { Benefit } from '../types';

export const benefits: Record<Locale, Benefit[]> = {
  az: [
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
  ],
  ru: [
    {
      title: 'Индивидуальный подход',
      description: 'Темп обучения подстраивается под ваш уровень подготовки.',
      icon: UserRound,
    },
    {
      title: 'Практические занятия',
      description: 'Теория применяется на реальной дороге, за рулём.',
      icon: CarFront,
    },
    {
      title: 'Опытные инструкторы',
      description: 'Преподаватели, которые понятно объясняют и считают повторение важным.',
      icon: GraduationCap,
    },
    {
      title: 'Удобный график занятий',
      description: 'Планируйте время уроков в соответствии с ритмом вашей жизни.',
      icon: CalendarDays,
    },
  ],
};
