import type { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  to: string;
  end?: boolean;
}

export interface Benefit {
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface Partner {
  id: string;
  name: string;
  url: string;
  domain: string;
  logo: string;
  logoWidth: number;
  logoHeight: number;
  logoClassName: string;
}

export interface Course {
  slug: string;
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  highlights: string[];
  href: string;
}

export interface ProgramTopic {
  title: string;
  description: string;
}

export interface ProgramFact {
  label: string;
  value: string;
  pending?: boolean;
}

export interface Program {
  id: string;
  number: string;
  label: string;
  heading: string;
  description: string;
  topics: ProgramTopic[];
  image: string;
  imageAlt: string;
  courseValue: string;
  facts: ProgramFact[];
}

export interface Instructor {
  id: string;
  code: string;
  displayName: string;
  fullName: string;
  title: string;
  experience: string;
  experienceLabel: string;
  bio: string;
  approach: string;
  categories: string[];
  photoUrl: string | null;
  isPlaceholder: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  course: string;
  quote: string;
  photoUrl?: string;
  /** Yalnız real, təsdiqlənmiş reytinq məlumatı olduqda göstərilir. */
  rating?: 1 | 2 | 3 | 4 | 5;
  videoUrl?: string;
  isVerified: boolean;
}

export interface ExamQuestion {
  id: string;
  category: string;
  prompt: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface RegistrationValues {
  fullName: string;
  phone: string;
  course: string;
  format: string;
  message: string;
  consent: boolean;
}

export type RegistrationErrors = Partial<Record<keyof RegistrationValues, string>>;

export interface InstagramPost {
  id: string;
  caption: string;
  mediaType: 'IMAGE' | 'VIDEO' | 'CAROUSEL_ALBUM';
  mediaUrl: string;
  thumbnailUrl?: string;
  permalink: string;
}

export interface SeoEntry {
  path: string;
  locale: 'az' | 'ru';
  page: 'home' | 'about' | 'programs' | 'instructors' | 'testimonials' | 'exam' | 'contact';
  title: string;
  description: string;
}
