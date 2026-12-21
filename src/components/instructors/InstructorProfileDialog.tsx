import { BadgeCheck, BookOpenCheck, GraduationCap, X } from 'lucide-react';
import { useId } from 'react';
import { useModal } from '../../hooks/useModal';
import { useI18n } from '../../i18n';
import type { Instructor } from '../../types';
import { assetPath } from '../../utils/assetPath';
import { PrimaryButton } from '../common/PrimaryButton';
import { SecondaryButton } from '../common/SecondaryButton';

interface InstructorProfileDialogProps {
  instructor: Instructor | null;
  onClose: () => void;
}

/**
 * Təlimçinin ətraflı profili üçün modal.
 * Hazırda placeholder məlumatlarla işləyir; real məlumat/foto əlavə edildikdə avtomatik göstərilir.
 */
export function InstructorProfileDialog({
  instructor,
  onClose,
}: InstructorProfileDialogProps) {
  const titleId = useId();
  const { t, path } = useI18n();
  const dialogRef = useModal<HTMLDivElement>(instructor !== null, onClose);

  if (!instructor) return null;

  return (
    <div
      className="backdrop-enter fixed inset-0 z-[90] flex items-end justify-center bg-navy-950/75 p-0 backdrop-blur-sm sm:items-center sm:p-5"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="modal-enter relative max-h-[93dvh] w-full max-w-[1040px] overflow-y-auto rounded-t-[2rem] bg-card shadow-lift outline-none sm:rounded-[2rem]"
      >
        <div className="pointer-events-none sticky top-0 z-30 flex justify-end px-4 pb-0 pt-4 lg:px-5 lg:pt-5" style={{ marginBottom: '-4rem' }}>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.instructors.closeDialog}
            className="pointer-events-auto inline-flex size-11 items-center justify-center rounded-full border border-white/30 bg-navy-950/85 text-white shadow-card backdrop-blur-md transition hover:bg-navy-800"
          >
            <X className="size-5" strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        <div className="grid lg:grid-cols-[0.82fr_1.18fr]">
          <div
            data-surface="dark"
            className="navy-backdrop relative min-h-[260px] overflow-hidden p-7 text-white sm:min-h-[320px] lg:min-h-full lg:p-9"
          >
            <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            {instructor.photoUrl ? (
              <img
                src={assetPath(instructor.photoUrl)}
                alt={`${instructor.fullName} — ${instructor.title}`}
                className="absolute inset-0 size-full object-cover object-top"
              />
            ) : (
              <div className="relative z-10 flex h-full min-h-[210px] flex-col justify-between">
                <p className="text-[0.64rem] font-extrabold uppercase tracking-[0.17em] text-white/65">
                  {t.instructors.photoSlot}
                </p>
                <div className="flex flex-1 items-center justify-center py-5">
                  <div className="relative flex size-44 items-center justify-center rounded-full border border-dashed border-white/25 sm:size-52">
                    <div className="flex size-32 items-center justify-center rounded-full border border-white/10 bg-white/[0.065] sm:size-36">
                      <GraduationCap
                        className="size-14 text-amber-500 sm:size-16"
                        strokeWidth={1.35}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[0.62rem] font-extrabold uppercase tracking-[0.17em] text-white/60">
                      {t.instructors.instructorCode}
                    </p>
                    <p className="mt-1 font-display text-[2.2rem] font-extrabold leading-none tracking-[-0.05em] text-white">
                      {instructor.code}
                    </p>
                  </div>
                  <p className="max-w-[170px] text-right text-[0.72rem] leading-5 text-white/65">
                     {t.instructors.dialogNote}
                  </p>
                </div>
              </div>
            )}
          </div>

          <div className="p-6 sm:p-8 lg:p-10 xl:p-12">
            {instructor.isPlaceholder && (
              <span className="eyebrow-chip border border-amber-600/15 bg-amber-soft text-accent-ink">
                <span className="size-1.5 rounded-full bg-neon-600" aria-hidden="true" />
                 {t.instructors.sampleProfile}
              </span>
            )}
            <h2
              id={titleId}
              className="mt-4 font-display text-[clamp(1.75rem,3.3vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-ink"
            >
              {instructor.fullName}
            </h2>
            <p className="mt-2 font-display text-[1rem] font-bold text-accent-ink sm:text-[1.08rem]">
              {instructor.title}
            </p>

            <dl className="mt-6 grid gap-3 sm:grid-cols-2">
              <div className="rounded-2xl border border-line bg-surface p-4">
                <dt className="flex items-center gap-2 text-[0.65rem] font-extrabold uppercase tracking-[0.13em] text-muted">
                  <BadgeCheck className="size-3.5 text-accent-ink" aria-hidden="true" />
                  {instructor.experienceLabel}
                </dt>
                <dd className="mt-2 text-[0.86rem] font-bold leading-6 text-ink">
                  {instructor.experience}
                </dd>
              </div>
              <div className="rounded-2xl border border-line bg-surface p-4">
                <dt className="flex items-center gap-2 text-[0.65rem] font-extrabold uppercase tracking-[0.13em] text-muted">
                  <BookOpenCheck className="size-3.5 text-accent-ink" aria-hidden="true" />
                  {t.instructors.categories}
                </dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {instructor.categories.map((category) => (
                    <span
                      key={category}
                      className="rounded-full border border-line bg-card px-2.5 py-1 text-[0.75rem] font-bold text-ink-soft"
                    >
                      {category}
                    </span>
                  ))}
                </dd>
              </div>
            </dl>

            <section className="mt-7">
              <h3 className="font-display text-[0.94rem] font-extrabold text-ink">
                 {t.instructors.about}
              </h3>
              <p className="mt-2 text-[0.91rem] leading-7 text-muted">{instructor.bio}</p>
            </section>

            <section className="mt-5">
              <h3 className="font-display text-[0.94rem] font-extrabold text-ink">
                 {t.instructors.teachingApproach}
              </h3>
              <p className="mt-2 text-[0.91rem] leading-7 text-muted">{instructor.approach}</p>
            </section>

            <div className="mt-7 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap">
              <PrimaryButton to={`${path.contact}#qeydiyyat`}>{t.nav.register}</PrimaryButton>
              <SecondaryButton onClick={onClose}>{t.instructors.close}</SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
