import { BadgeCheck, BookOpenCheck, GraduationCap } from 'lucide-react';
import { PageContainer } from '../common/PageContainer';
import { SecondaryButton } from '../common/SecondaryButton';
import { SectionTitle } from '../common/SectionTitle';
import { useI18n } from '../../i18n';

export function FeaturedInstructor() {
  const { t, path } = useI18n();
  const rowIcons = [BadgeCheck, GraduationCap, BookOpenCheck];
  const placeholderRows = t.featuredInstructor.rows.map((row, index) => ({
    ...row,
    icon: rowIcons[index],
  }));

  return (
    <section className="bg-card py-20 lg:py-28" aria-labelledby="featured-instructor-heading">
      <PageContainer>
        <SectionTitle
          id="featured-instructor-heading"
          eyebrow={t.featuredInstructor.eyebrow}
          title={
            <>
              {t.featuredInstructor.titleBefore}
              <span className="text-accent-ink">{t.featuredInstructor.titleAccent}</span>
            </>
          }
          description={t.featuredInstructor.description}
        />

        <div className="mt-10 overflow-hidden rounded-[2rem] border border-line bg-card shadow-card lg:mt-12 lg:grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div
            data-surface="dark"
            className="navy-backdrop relative flex min-h-[330px] flex-col justify-between overflow-hidden p-7 text-white sm:min-h-[390px] sm:p-9 lg:min-h-[440px]"
          >
            <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 size-72 rounded-full bg-amber-500/15 blur-3xl"
              aria-hidden="true"
            />

            <div className="relative z-10 flex items-center justify-between gap-4">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-white/80">
                <span className="size-1.5 rounded-full bg-neon-400" aria-hidden="true" />
                {t.featuredInstructor.status}
              </span>
              <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-white/60">
                {t.featuredInstructor.team}
              </span>
            </div>

            <div className="relative z-10 flex flex-1 items-center justify-center py-8">
              <div className="relative flex size-48 items-center justify-center rounded-full border border-dashed border-white/25 sm:size-56">
                <div
                  className="absolute -right-2 top-4 flex size-11 items-center justify-center rounded-full bg-amber-500 text-navy-950 shadow-glow"
                  aria-hidden="true"
                >
                  <BadgeCheck className="size-5" />
                </div>
                <div className="flex size-32 items-center justify-center rounded-full border border-white/10 bg-white/[0.065] sm:size-36">
                  <GraduationCap className="size-14 text-amber-500 sm:size-16" strokeWidth={1.35} aria-hidden="true" />
                </div>
              </div>
            </div>

            <div className="relative z-10 flex items-end justify-between gap-5">
              <div>
                <p className="text-[0.63rem] font-extrabold uppercase tracking-[0.18em] text-white/60">
                  {t.featuredInstructor.role}
                </p>
                <p className="mt-1 font-display text-[2rem] font-extrabold leading-none tracking-[-0.05em] text-white">
                  T01
                </p>
              </div>
              <p className="max-w-[190px] text-right text-[0.75rem] leading-5 text-white/65">
                 {t.featuredInstructor.note}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center p-7 sm:p-9 lg:p-11 xl:p-14">
            <p className="text-[0.69rem] font-extrabold uppercase tracking-[0.16em] text-accent-ink">
              {t.featuredInstructor.sampleField}
            </p>
            <h3 className="mt-3 font-display text-[1.7rem] font-extrabold leading-[1.15] tracking-[-0.035em] text-ink sm:text-[2rem]">
              {t.featuredInstructor.heading}
            </h3>
            <p className="mt-4 text-[0.94rem] leading-7 text-muted">
              {t.featuredInstructor.body}
            </p>

            <ul className="mt-7 divide-y divide-line border-y border-line">
              {placeholderRows.map((row) => {
                const Icon = row.icon;
                return (
                  <li key={row.label} className="flex items-center gap-4 py-3.5">
                    <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-tint text-accent-ink">
                      <Icon className="size-[17px]" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div className="flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                      <span className="text-[0.84rem] font-bold text-ink">{row.label}</span>
                      <span className="text-[0.78rem] text-muted">{row.value}</span>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-7">
              <SecondaryButton to={path.instructors}>{t.featuredInstructor.button}</SecondaryButton>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
