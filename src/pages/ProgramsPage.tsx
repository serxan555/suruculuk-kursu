import { ChevronDown, Info, Route } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CtaBand } from '../components/common/CtaBand';
import { DecodeText } from '../components/common/DecodeText';
import { PageContainer } from '../components/common/PageContainer';
import { SectionTitle } from '../components/common/SectionTitle';
import { ProgramSection } from '../components/courses/ProgramSection';
import { PageHero } from '../components/layout/PageHero';
import { programs, programFaq } from '../data/programs';
import { useI18n } from '../i18n';

export default function ProgramsPage() {
  const { t, path, locale } = useI18n();
  const localizedPrograms = programs[locale];

  return (
    <div className="page-enter">
      <PageHero
        eyebrow={t.programs.hero.eyebrow}
        currentLabel={t.programs.hero.currentLabel}
        title={t.programs.hero.title}
        description={t.programs.hero.description}
        index="02"
        icon={Route}
      />

      <section className="bg-card pb-20 pt-10 sm:pt-12 lg:pb-28 lg:pt-14">
        <PageContainer>
          <div className="flex flex-col gap-5 rounded-[1.75rem] border border-line bg-surface p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between lg:gap-8 lg:px-8">
            <div className="flex items-start gap-4">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-card text-ink-soft shadow-soft">
                <Info className="size-[19px]" strokeWidth={2} aria-hidden="true" />
              </span>
              <div>
                <p className="font-display text-[0.94rem] font-extrabold text-ink">
                  {t.programs.noticeTitle}
                </p>
                <p className="mt-1 max-w-[760px] text-[0.85rem] leading-6 text-muted">
                  {t.programs.noticeText}
                </p>
              </div>
            </div>
            <Link
              to={`${path.contact}?kurs=meslehet#qeydiyyat`}
              className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-full border border-line-strong bg-card px-5 py-3 text-[0.82rem] font-extrabold text-ink transition hover:border-line-strong hover:bg-tint"
            >
              <DecodeText text={t.programs.clarify} />
            </Link>
          </div>

          <nav aria-label={t.programs.tocAria} className="mt-10">
            <p className="mb-3 text-[0.66rem] font-extrabold uppercase tracking-[0.16em] text-muted">
              {t.programs.tocLabel}
            </p>
            <div className="flex flex-wrap gap-2.5">
              {localizedPrograms.map((program) => (
                <a
                  key={program.id}
                  href={`#${program.id}`}
                  className="group inline-flex items-center gap-2.5 rounded-full border border-line bg-card px-4 py-2.5 text-[0.82rem] font-bold text-ink transition hover:border-line-strong hover:bg-hover"
                >
                  <span className="font-display text-[0.68rem] font-extrabold text-subtle">
                    {program.number}
                  </span>
                  <DecodeText text={program.label} />
                </a>
              ))}
            </div>
          </nav>

          <div className="mt-12 space-y-20 lg:mt-16 lg:space-y-28">
            {localizedPrograms.map((program, index) => (
              <ProgramSection key={program.id} program={program} reversed={index % 2 === 1} />
            ))}
          </div>
        </PageContainer>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <PageContainer>
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16 xl:gap-20">
            <div>
              <SectionTitle
                eyebrow={t.programs.faqEyebrow}
                title={
                  <>
                    {t.programs.faqTitleBefore}
                    <span className="text-accent-ink">{t.programs.faqTitleAccent}</span>
                  </>
                }
                description={t.programs.faqDescription}
              />
              <Link
                to={`${path.contact}#qeydiyyat`}
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-navy-950 px-5 py-3 text-[0.84rem] font-extrabold text-white transition hover:bg-navy-800"
              >
                <DecodeText text={t.programs.ask} />
              </Link>
            </div>

            <div className="divide-y divide-line rounded-[2rem] border border-line bg-card px-5 shadow-soft sm:px-7">
              {programFaq[locale].map((item, index) => (
                <details key={item.question} className="group py-5" open={index === 0}>
                  <summary className="flex list-none items-center justify-between gap-5 rounded-lg font-display text-[0.98rem] font-extrabold leading-snug tracking-[-0.02em] text-ink [&::-webkit-details-marker]:hidden sm:text-[1.05rem]">
                    {item.question}
                    <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-tint text-ink-soft transition duration-300 group-open:rotate-180 group-open:bg-amber-500 group-open:text-navy-950">
                      <ChevronDown className="size-4" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                  </summary>
                  <p className="mt-3 max-w-[620px] pr-8 text-[0.9rem] leading-7 text-muted">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </PageContainer>
      </section>

      <div className="bg-surface pb-20 pt-2 lg:pb-24">
        <CtaBand
          title={t.programs.ctaTitle}
          description={t.programs.ctaDescription}
        />
      </div>
    </div>
  );
}
