import { ArrowRight, GraduationCap, UserRound } from 'lucide-react';
import type { Instructor } from '../../types';
import { useI18n } from '../../i18n';
import { assetPath } from '../../utils/assetPath';
import { DecodeText } from '../common/DecodeText';

interface InstructorCardProps {
  instructor: Instructor;
  onOpen: (instructor: Instructor) => void;
}

export function InstructorCard({ instructor, onOpen }: InstructorCardProps) {
  const { t } = useI18n();
  return (
    <article className="card-lift group flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-soft">
      <div
        data-surface="dark"
        className="relative aspect-[4/3.15] overflow-hidden bg-navy-950"
      >
        {instructor.photoUrl ? (
          <>
            <img
              src={assetPath(instructor.photoUrl)}
              alt={`${instructor.fullName} — ${instructor.title}`}
              loading="lazy"
              decoding="async"
              className="size-full object-cover object-top transition duration-700 ease-out group-hover:scale-[1.035]"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent"
              aria-hidden="true"
            />
          </>
        ) : (
          <div className="navy-backdrop absolute inset-0">
            <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-10 -top-12 size-48 rounded-full bg-amber-500/15 blur-3xl"
              aria-hidden="true"
            />
            <span
              className="text-stroke-white pointer-events-none absolute -bottom-3 right-3 font-display text-[5.2rem] font-extrabold leading-none tracking-[-0.08em]"
              aria-hidden="true"
            >
              {instructor.code}
            </span>
            <div className="absolute inset-0 flex items-center justify-center pb-3">
              <div className="relative flex size-32 items-center justify-center rounded-full border border-dashed border-white/25">
                <div className="flex size-24 items-center justify-center rounded-full border border-white/10 bg-white/[0.065]">
                  <GraduationCap
                    className="size-[42px] text-amber-500"
                    strokeWidth={1.4}
                    aria-hidden="true"
                  />
                </div>
                <span
                  className="absolute -right-1 top-2 flex size-8 items-center justify-center rounded-full bg-amber-500 text-navy-950"
                  aria-hidden="true"
                >
                  <UserRound className="size-4" strokeWidth={2} />
                </span>
              </div>
            </div>
          </div>
        )}

        <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[0.6rem] font-extrabold uppercase tracking-[0.12em] text-navy-950 shadow-soft backdrop-blur-sm">
          <span className="size-1.5 rounded-full bg-neon-500" aria-hidden="true" />
          {instructor.isPlaceholder ? t.instructors.sampleProfile : t.instructors.instructor}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
        <p className="text-[0.63rem] font-extrabold uppercase tracking-[0.16em] text-subtle">
          {t.instructors.instructor} · {instructor.code}
        </p>
        <h2 className="mt-2 font-display text-[1.2rem] font-extrabold leading-tight tracking-[-0.03em] text-ink sm:text-[1.32rem]">
          {instructor.displayName}
        </h2>
        <p className="mt-1.5 text-[0.8rem] font-semibold leading-5 text-accent-ink">
          {instructor.title}
        </p>

        <p className="mt-4 line-clamp-3 text-[0.84rem] leading-6 text-muted">
          {instructor.bio}
        </p>

        <dl className="mt-5 space-y-2.5 border-t border-line pt-4 text-[0.78rem]">
          <div className="flex items-start justify-between gap-3">
            <dt className="shrink-0 text-muted">{instructor.experienceLabel}</dt>
            <dd className="text-right font-bold text-ink-soft">{instructor.experience}</dd>
          </div>
          <div className="flex items-start justify-between gap-3">
            <dt className="shrink-0 text-muted">{t.instructors.category}</dt>
            <dd className="text-right font-bold text-ink-soft">{instructor.categories[0]}</dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={() => onOpen(instructor)}
          aria-haspopup="dialog"
          className="group/btn mt-6 inline-flex w-full items-center justify-between gap-2 rounded-full border border-line bg-card px-4 py-2.5 text-left font-display text-[0.78rem] font-extrabold text-ink transition hover:border-line-strong hover:bg-hover"
        >
          <DecodeText text={t.instructors.viewProfile} />
          <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-amber-500 text-navy-950 transition group-hover/btn:bg-navy-950 group-hover/btn:text-amber-400">
            <ArrowRight className="arrow-nudge size-4" strokeWidth={2.2} aria-hidden="true" />
          </span>
        </button>
      </div>
    </article>
  );
}
