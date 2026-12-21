import {
  BookOpenCheck,
  Check,
  Compass,
  HeartHandshake,
  MessageSquareText,
  Route,
  Target,
} from 'lucide-react';
import { CtaBand } from '../components/common/CtaBand';
import { PageContainer } from '../components/common/PageContainer';
import { SectionTitle } from '../components/common/SectionTitle';
import { PageHero } from '../components/layout/PageHero';
import { useI18n } from '../i18n';
import { assetPath } from '../utils/assetPath';

export default function AboutPage() {
  const { t } = useI18n();
  const a = t.about;
  const reasonIcons = [HeartHandshake, Route, BookOpenCheck, MessageSquareText];
  const reasons = a.why.reasons.map((reason, index) => ({
    ...reason,
    number: String(index + 1).padStart(2, '0'),
    icon: reasonIcons[index],
  }));

  return (
    <div className="page-enter">
      <PageHero
        eyebrow={a.hero.eyebrow}
        currentLabel={a.hero.currentLabel}
        title={a.hero.title}
        description={a.hero.description}
        index="01"
        icon={Compass}
      />

      {/* Biz kimik */}
      <section className="relative overflow-hidden bg-card py-20 lg:py-28">
        <PageContainer>
          <div className="grid items-center gap-14 lg:grid-cols-[0.96fr_1.04fr] lg:gap-16 xl:gap-20">
            <div className="relative mx-auto w-full max-w-[560px] lg:mx-0">
              <div
                className="pointer-events-none absolute -right-5 -top-5 size-36 rounded-full border-[18px] border-amber-500/25"
                aria-hidden="true"
              />
              <div className="relative overflow-hidden rounded-[2rem] bg-tint-strong shadow-card">
                <img
                  src={assetPath('/images/driver-pov.webp')}
                  alt={a.intro.imageAlt1}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3.15] w-full object-cover"
                />
                <span className="absolute left-5 top-5 rounded-full bg-navy-950/60 px-3 py-1.5 text-[0.63rem] font-bold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                  {a.intro.illustrative}
                </span>
              </div>
              <div className="absolute -bottom-10 right-1 hidden w-[210px] overflow-hidden rounded-[1.5rem] border-[6px] border-card bg-tint-strong shadow-lift sm:block lg:-right-8 lg:w-[228px]">
                <img
                  src={assetPath('/images/classroom-portrait.webp')}
                  alt={a.intro.imageAlt2}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full object-cover"
                />
              </div>
              <div
                className="pointer-events-none absolute -bottom-5 -left-3 -z-10 h-40 w-40 rounded-full bg-amber-soft-strong blur-2xl"
                aria-hidden="true"
              />
            </div>

            <div>
              <SectionTitle
                eyebrow={a.intro.eyebrow}
                title={
                  <>
                    {a.intro.titleBefore}
                    <span className="text-accent-ink">{a.intro.titleAccent}</span>
                    {a.intro.titleAfter}
                  </>
                }
              />
              <div className="mt-6 space-y-4 text-[0.98rem] leading-7 text-muted sm:text-[1.02rem] sm:leading-8">
                {a.intro.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>

              <ul className="mt-7 space-y-3.5">
                {a.intro.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-[0.92rem] font-semibold leading-6 text-ink-soft"
                  >
                    <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-neon-500 text-navy-950">
                      <Check className="size-3.5" strokeWidth={2.8} aria-hidden="true" />
                    </span>
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-8 rounded-2xl border border-line bg-surface p-5">
                <p className="font-display text-[0.96rem] font-extrabold text-ink">
                  {a.intro.calloutTitle}
                </p>
                <p className="mt-1.5 text-[0.86rem] leading-6 text-muted">
                  {a.intro.calloutText}
                </p>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Missiya və fəlsəfə */}
      <section className="bg-surface py-20 lg:py-28">
        <PageContainer>
          <SectionTitle
            eyebrow={a.mission.eyebrow}
            title={
              <>
                {a.mission.titleBefore}
                <span className="text-accent-ink">{a.mission.titleAccent}</span>
                {a.mission.titleAfter}
              </>
            }
            description={a.mission.description}
          />

          <div className="mt-10 grid gap-5 lg:grid-cols-2 lg:gap-6">
            <article
              data-surface="dark"
              className="navy-backdrop relative isolate overflow-hidden rounded-[2rem] p-7 text-white shadow-card sm:p-9 lg:p-10"
            >
              <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
              <span
                className="text-stroke-white pointer-events-none absolute -right-2 -top-5 font-display text-[8rem] font-extrabold leading-none tracking-[-0.08em] sm:text-[10rem]"
                aria-hidden="true"
              >
                01
              </span>
              <div className="relative z-10">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-amber-500 text-navy-950">
                  <Target className="size-6" strokeWidth={2} aria-hidden="true" />
                </span>
                <p className="mt-7 text-[0.69rem] font-extrabold uppercase tracking-[0.17em] text-amber-500">
                  {a.mission.missionLabel}
                </p>
                <h3 className="mt-3 font-display text-[1.85rem] font-extrabold leading-[1.15] tracking-[-0.035em] text-white sm:text-[2.15rem]">
                  {a.mission.missionHeading}
                </h3>
                <p className="mt-4 max-w-[520px] text-[0.96rem] leading-7 text-navy-100/80">
                  {a.mission.missionText}
                </p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {a.mission.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[0.75rem] font-bold text-white/80"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>

            <article className="relative overflow-hidden rounded-[2rem] border border-line bg-card p-7 shadow-soft sm:p-9 lg:p-10">
              <span
                className="text-stroke-navy pointer-events-none absolute -right-2 -top-5 font-display text-[8rem] font-extrabold leading-none tracking-[-0.08em] sm:text-[10rem]"
                aria-hidden="true"
              >
                02
              </span>
              <div className="relative z-10">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-tint text-ink-soft">
                  <Compass className="size-6" strokeWidth={2} aria-hidden="true" />
                </span>
                <p className="mt-7 text-[0.69rem] font-extrabold uppercase tracking-[0.17em] text-accent-ink">
                  {a.mission.philosophyLabel}
                </p>
                <h3 className="mt-3 font-display text-[1.85rem] font-extrabold leading-[1.15] tracking-[-0.035em] text-ink sm:text-[2.15rem]">
                  {a.mission.philosophyHeading}
                </h3>
                <p className="mt-4 text-[0.96rem] leading-7 text-muted">
                  {a.mission.philosophyText}
                </p>
                <ol className="mt-7 grid gap-2.5 sm:grid-cols-2">
                  {a.mission.learningCycle.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-center gap-2.5 rounded-xl bg-surface px-3.5 py-3 text-[0.84rem] font-bold text-ink-soft"
                    >
                      <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-navy-950 font-display text-[0.66rem] font-extrabold text-amber-500">
                        {index + 1}
                      </span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
            </article>
          </div>
        </PageContainer>
      </section>

      {/* Niyə SS.555 */}
      <section className="bg-card py-20 lg:py-28">
        <PageContainer>
          <div className="grid gap-12 lg:grid-cols-[0.86fr_1.14fr] lg:gap-16 xl:gap-20">
            <div>
              <SectionTitle
                eyebrow={a.why.eyebrow}
                title={
                  <>
                    {a.why.titleBefore}
                    <span className="text-accent-ink">{a.why.titleAccent}</span>
                    {a.why.titleAfter}
                  </>
                }
                description={a.why.description}
              />
              <div className="mt-8 overflow-hidden rounded-[1.75rem] border border-line bg-surface">
                <img
                  src={assetPath('/images/steering-portrait.webp')}
                  alt={a.why.imageAlt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <ul className="divide-y divide-line border-y border-line">
              {reasons.map((reason) => {
                const Icon = reason.icon;
                return (
                  <li key={reason.number} className="group flex gap-5 py-6 first:pt-6 sm:gap-6 sm:py-7">
                    <span className="font-display text-[0.78rem] font-extrabold tabular-nums tracking-[0.08em] text-subtle">
                      {reason.number}
                    </span>
                    <span className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-tint text-ink-soft transition duration-300 group-hover:bg-amber-500 group-hover:text-navy-950">
                      <Icon className="size-[23px]" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[1.18rem] font-extrabold tracking-[-0.025em] text-ink sm:text-[1.3rem]">
                        {reason.title}
                      </h3>
                      <p className="mt-2 max-w-[560px] text-[0.92rem] leading-7 text-muted">
                        {reason.text}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>
        </PageContainer>
      </section>

      {/* Fərdi yanaşma və metodika */}
      <section className="bg-surface py-20 lg:py-28">
        <PageContainer>
          <SectionTitle
            align="center"
            eyebrow={a.approach.eyebrow}
            title={
              <>
                {a.approach.titleLead}
                <span className="text-accent-ink">{a.approach.titleAccent}</span>
              </>
            }
            description={a.approach.description}
          />

          <div className="mt-12 space-y-16 lg:mt-16 lg:space-y-24">
            <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16 xl:gap-20">
              <div className="relative overflow-hidden rounded-[2rem] bg-card shadow-card">
                <img
                  src={assetPath('/images/planning.webp')}
                  alt={a.approach.imageAlt1}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute left-5 top-5 rounded-full bg-navy-950/60 px-3 py-1.5 text-[0.63rem] font-bold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                  {a.approach.illustrative}
                </span>
              </div>
              <div>
                <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-accent-ink">
                  {a.approach.firstLabel}
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.55rem)] font-extrabold leading-[1.12] tracking-[-0.035em] text-ink">
                  {a.approach.firstTitle}
                </h3>
                <p className="mt-4 text-[0.98rem] leading-7 text-muted sm:text-[1.02rem] sm:leading-8">
                  {a.approach.firstText}
                </p>
                <ul className="mt-6 space-y-3">
                  {a.approach.firstPoints.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.92rem] font-semibold leading-6 text-ink-soft">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-neon-500 text-navy-950">
                        <Check className="size-3" strokeWidth={2.8} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="grid items-center gap-9 lg:grid-cols-2 lg:gap-16 xl:gap-20">
              <div className="order-2 lg:order-1">
                <p className="text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-accent-ink">
                  {a.approach.secondLabel}
                </p>
                <h3 className="mt-3 font-display text-[clamp(1.8rem,3.2vw,2.55rem)] font-extrabold leading-[1.12] tracking-[-0.035em] text-ink">
                  {a.approach.secondTitle}
                </h3>
                <p className="mt-4 text-[0.98rem] leading-7 text-muted sm:text-[1.02rem] sm:leading-8">
                  {a.approach.secondText}
                </p>
                <ul className="mt-6 space-y-3">
                  {a.approach.secondPoints.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[0.92rem] font-semibold leading-6 text-ink-soft">
                      <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-neon-500 text-navy-950">
                        <Check className="size-3" strokeWidth={2.8} aria-hidden="true" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="relative order-1 overflow-hidden rounded-[2rem] bg-card shadow-card lg:order-2">
                <img
                  src={assetPath('/images/learning-class.webp')}
                  alt={a.approach.imageAlt2}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <span className="absolute left-5 top-5 rounded-full bg-navy-950/60 px-3 py-1.5 text-[0.63rem] font-bold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                  {a.approach.illustrative}
                </span>
              </div>
            </div>
          </div>
        </PageContainer>
      </section>

      {/* Təhsil mühiti */}
      <section data-surface="dark" className="navy-backdrop relative overflow-hidden py-20 text-white lg:py-28">
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <PageContainer className="relative z-10">
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center lg:gap-16">
            <div>
              <SectionTitle
                tone="dark"
                eyebrow={a.environment.eyebrow}
                title={
                  <>
                    {a.environment.titleBefore}
                    <span className="text-amber-500">{a.environment.titleAccent}</span>
                    {a.environment.titleAfter}
                  </>
                }
                description={a.environment.description}
              />
              <ul className="mt-7 space-y-3">
                {a.environment.points.map((item) => (
                  <li key={item} className="flex items-center gap-3 text-[0.92rem] font-semibold text-white/85">
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-neon-500 text-navy-950">
                      <Check className="size-3.5" strokeWidth={2.8} aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
              <p className="mt-8 max-w-[420px] text-[0.78rem] leading-6 text-white/60">
                {a.environment.note}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <figure className="relative col-span-2 overflow-hidden rounded-[1.75rem] bg-navy-800">
                <img
                  src={assetPath('/images/learning-class.webp')}
                  alt={a.environment.imageAltDiscussion}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[16/8] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/60 to-transparent" aria-hidden="true" />
                <span className="absolute bottom-4 left-4 font-display text-sm font-bold text-white">
                  {a.environment.captionDiscussion}
                </span>
              </figure>
              <figure className="relative overflow-hidden rounded-[1.5rem] bg-navy-800">
                <img
                  src={assetPath('/images/theory-classroom.webp')}
                  alt={a.environment.imageAltClassroom}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 to-transparent" aria-hidden="true" />
                <span className="absolute bottom-4 left-4 font-display text-sm font-bold text-white">
                  {a.environment.captionClassroom}
                </span>
              </figure>
              <figure className="relative overflow-hidden rounded-[1.5rem] bg-navy-800">
                <img
                  src={assetPath('/images/driving-student.webp')}
                  alt={a.environment.imageAltStudent}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950/65 to-transparent" aria-hidden="true" />
                <span className="absolute bottom-4 left-4 font-display text-sm font-bold text-white">
                  {a.environment.captionPractical}
                </span>
              </figure>
            </div>
          </div>
        </PageContainer>
      </section>

      <CtaBand className="bg-surface py-20 lg:py-24" />
    </div>
  );
}
