import { ArrowRight, Check } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Course } from '../../types';
import { useI18n } from '../../i18n';
import { assetPath } from '../../utils/assetPath';
import { DecodeText } from '../common/DecodeText';

interface CourseCardProps {
  course: Course;
}

export function CourseCard({ course }: CourseCardProps) {
  const { t } = useI18n();
  return (
    <article className="group h-full">
      <Link
        to={course.href}
        className="card-lift flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-soft"
      >
        <div className="relative aspect-[16/10] overflow-hidden bg-tint-strong">
          <img
            src={assetPath(course.image)}
            alt={course.imageAlt}
            loading="lazy"
            decoding="async"
            className="size-full object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-navy-950/45 via-transparent to-transparent"
            aria-hidden="true"
          />
          <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-navy-950 shadow-soft backdrop-blur-sm">
            <span className="size-1.5 rounded-full bg-neon-500" aria-hidden="true" />
            {t.programSection.stagePrefix} {course.number}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
          <h3 className="font-display text-[1.35rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.5rem]">
            {course.title}
          </h3>
          <p className="mt-3 text-[0.9rem] leading-6 text-muted sm:text-[0.93rem]">
            {course.description}
          </p>

          <ul className="mt-5 space-y-2.5 border-t border-line pt-5">
            {course.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2.5 text-[0.82rem] font-semibold leading-5 text-ink-soft">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-neon-500/20 text-ink-soft">
                  <Check className="size-3" strokeWidth={2.8} aria-hidden="true" />
                </span>
                <span>{highlight}</span>
              </li>
            ))}
          </ul>

          <span className="mt-7 inline-flex items-center gap-2.5 font-display text-[0.86rem] font-extrabold text-ink-soft lg:mt-auto lg:pt-7">
            <DecodeText text={t.youtube.more} />
            <span className="flex size-8 items-center justify-center rounded-full bg-amber-500 text-navy-950 transition duration-300 group-hover:bg-navy-950 group-hover:text-amber-400">
              <ArrowRight className="arrow-nudge size-4" strokeWidth={2.2} aria-hidden="true" />
            </span>
          </span>
        </div>
      </Link>
    </article>
  );
}
