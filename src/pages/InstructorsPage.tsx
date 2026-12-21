import { BookOpenCheck, GraduationCap, HeartHandshake, Info, MessageSquareText } from 'lucide-react';
import { useCallback, useState } from 'react';
import { CtaBand } from '../components/common/CtaBand';
import { PageContainer } from '../components/common/PageContainer';
import { SectionTitle } from '../components/common/SectionTitle';
import { InstructorCard } from '../components/instructors/InstructorCard';
import { InstructorProfileDialog } from '../components/instructors/InstructorProfileDialog';
import { PageHero } from '../components/layout/PageHero';
import { instructors } from '../data/instructors';
import { useI18n } from '../i18n';
import type { Instructor } from '../types';

export default function InstructorsPage() {
  const [selectedInstructor, setSelectedInstructor] = useState<Instructor | null>(null);
  const closeDialog = useCallback(() => setSelectedInstructor(null), []);
  const { t, locale } = useI18n();
  const localizedInstructors = instructors[locale];
  const qualityIcons = [MessageSquareText, HeartHandshake, BookOpenCheck];
  const teacherQualities = t.instructors.qualities.map((quality, index) => ({
    ...quality,
    icon: qualityIcons[index],
  }));

  return (
    <div className="page-enter">
      <PageHero
        eyebrow={t.instructors.hero.eyebrow}
        currentLabel={t.instructors.hero.currentLabel}
        title={t.instructors.hero.title}
        description={t.instructors.hero.description}
        index="03"
        icon={GraduationCap}
      />

      <section className="bg-card py-16 lg:py-24">
        <PageContainer>
          <div className="flex flex-col gap-4 rounded-[1.75rem] border border-line bg-surface p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6 lg:px-8">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-card text-ink-soft shadow-soft">
              <Info className="size-[19px]" strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-[0.96rem] font-extrabold text-ink">
                {t.instructors.noticeTitle}
              </p>
              <p className="mt-1.5 max-w-[840px] text-[0.88rem] leading-6 text-muted">
                {t.instructors.noticeText}
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-12 lg:gap-6 xl:grid-cols-3">
            {localizedInstructors.map((instructor) => (
              <InstructorCard
                key={instructor.id}
                instructor={instructor}
                onOpen={setSelectedInstructor}
              />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="bg-surface py-20 lg:py-24">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[0.82fr_1.18fr] lg:items-start lg:gap-14">
            <SectionTitle
              eyebrow={t.instructors.approachEyebrow}
              title={
                <>
                  {t.instructors.approachTitleBefore}
                  <span className="text-accent-ink">{t.instructors.approachTitleAccent}</span>
                  {t.instructors.approachTitleAfter}
                </>
              }
              description={t.instructors.approachDescription}
            />
            <div className="grid gap-4 sm:grid-cols-3">
              {teacherQualities.map((quality, index) => {
                const Icon = quality.icon;
                return (
                  <article
                    key={quality.title}
                    className="rounded-[1.5rem] border border-line bg-card p-5 shadow-soft sm:p-6"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="flex size-11 items-center justify-center rounded-2xl bg-tint text-ink-soft">
                        <Icon className="size-[21px]" strokeWidth={1.9} aria-hidden="true" />
                      </span>
                      <span className="font-display text-[0.72rem] font-extrabold tabular-nums tracking-[0.08em] text-subtle">
                        0{index + 1}
                      </span>
                    </div>
                    <h3 className="mt-5 font-display text-[1.05rem] font-extrabold leading-snug tracking-[-0.02em] text-ink">
                      {quality.title}
                    </h3>
                    <p className="mt-2 text-[0.84rem] leading-6 text-muted">{quality.text}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </PageContainer>
      </section>

      <div className="bg-surface pb-20 pt-2 lg:pb-24">
        <CtaBand
          title={t.instructors.ctaTitle}
          description={t.instructors.ctaDescription}
        />
      </div>

      <InstructorProfileDialog instructor={selectedInstructor} onClose={closeDialog} />
    </div>
  );
}
