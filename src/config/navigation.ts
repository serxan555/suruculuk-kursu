import { getMessages, pageRoutes, type Locale } from '../i18n';
import type { NavItem } from '../types';

export function getMainNav(locale: Locale): NavItem[] {
  const t = getMessages(locale);
  const path = pageRoutes[locale];
  return [
    { label: t.nav.home, to: path.home, end: true },
    { label: t.nav.about, to: path.about },
    { label: t.nav.programs, to: path.programs },
    { label: t.nav.instructors, to: path.instructors },
    { label: t.nav.testimonials, to: path.testimonials },
    { label: t.nav.contact, to: path.contact },
  ];
}

export function getFooterProgramLinks(locale: Locale): NavItem[] {
  const t = getMessages(locale);
  const path = pageRoutes[locale];
  return [
    { label: t.footer.programTheory, to: `${path.programs}#nazari-hazirliq` },
    { label: t.footer.programPractice, to: `${path.programs}#praktiki-surus` },
    { label: t.footer.programExam, to: `${path.programs}#imtahana-hazirliq` },
    { label: t.footer.onlineExam, to: path.exam },
  ];
}
