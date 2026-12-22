import { CalendarDays, CircleCheck, Play, ShieldCheck } from 'lucide-react';
import { PageContainer } from '../common/PageContainer';
import { PrimaryButton } from '../common/PrimaryButton';
import { SecondaryButton } from '../common/SecondaryButton';
import { useI18n } from '../../i18n';
import { assetPath } from '../../utils/assetPath';

export function HeroSection() {
  const { t, path } = useI18n();
  return (
    <section
      data-surface="dark"
      className="hero-backdrop relative isolate overflow-hidden text-white lg:min-h-[660px] xl:min-h-[700px]"
      aria-labelledby="hero-heading"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-32 top-1/3 hidden size-96 rounded-full bg-navy-500/20 blur-3xl lg:block"
        aria-hidden="true"
      />

      <img
        src={assetPath('/images/hero-car.webp')}
        width="872"
        height="455"
        alt={t.hero.imageAlt}
        fetchPriority="high"
        decoding="async"
        className="hero-media-enter image-mask-left pointer-events-none absolute bottom-0 -right-16 z-[2] hidden h-auto w-[63%] max-w-[1120px] select-none lg:block xl:-right-24"
      />
      <div
        className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-navy-950 via-navy-950/80 via-38% to-navy-950/0 lg:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] hidden h-20 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent lg:block"
        aria-hidden="true"
      />

      <PageContainer className="relative z-10 pb-8 pt-10 sm:pt-14 lg:pb-40 lg:pt-20 xl:pb-44 xl:pt-24">
        <div className="max-w-[730px]">
          <p className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.055] px-3.5 py-2 text-[0.66rem] font-extrabold uppercase tracking-[0.17em] text-white/80 backdrop-blur-sm sm:text-[0.7rem]">
            <span className="relative flex size-2" aria-hidden="true">
              <span className="absolute inline-flex size-full rounded-full bg-neon-400 opacity-50" />
              <span className="relative inline-flex size-2 rounded-full bg-neon-400" />
            </span>
            {t.hero.eyebrow}
          </p>

          <h1
            id="hero-heading"
            className="mt-5 font-display text-[clamp(2.35rem,5.5vw,5rem)] font-extrabold leading-[0.99] tracking-[-0.048em] sm:mt-6"
          >
            <span className="block text-white">{t.hero.titleLine1}</span>
            <span className="mt-1 block text-amber-500">
              {t.hero.titleAccent}<span className="text-white">.</span>
            </span>
          </h1>

          <p className="mt-5 max-w-[530px] text-[1.02rem] leading-7 text-navy-100/90 sm:mt-6 sm:text-[1.14rem] sm:leading-8">
            {t.hero.description}
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <PrimaryButton
              to={`${path.contact}#qeydiyyat`}
              size="lg"
              icon={<CalendarDays className="size-[19px] shrink-0" strokeWidth={2.2} aria-hidden="true" />}
              iconAfter={false}
              className="sm:min-w-[174px]"
            >
              {t.hero.cta}
            </PrimaryButton>
            <SecondaryButton
              to={path.programs}
              variant="light"
              icon={
                <span className="flex size-6 items-center justify-center rounded-full bg-white/10">
                  <Play className="size-3 translate-x-[1px] fill-current" aria-hidden="true" />
                </span>
              }
              className="sm:min-w-[210px]"
            >
              {t.hero.secondary}
            </SecondaryButton>
          </div>

          <p className="mt-4 flex items-start gap-2 text-[0.78rem] font-semibold leading-5 text-white/70 sm:items-center">
            <ShieldCheck className="mt-px size-4 shrink-0 text-neon-400 sm:mt-0" strokeWidth={2.1} aria-hidden="true" />
            <span>{t.hero.reassurance}</span>
          </p>

          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2.5 text-[0.8rem] font-semibold text-white/70 sm:text-[0.84rem]">
            {t.hero.points.map((point) => (
              <li key={point} className="inline-flex items-center gap-1.5">
                <CircleCheck className="size-4 text-neon-400" strokeWidth={2} aria-hidden="true" />
                {point}
              </li>
            ))}
          </ul>
        </div>
      </PageContainer>

      <div className="relative lg:hidden">
        <img
          src={assetPath('/images/hero-car.webp')}
          width="872"
          height="455"
          alt=""
          aria-hidden="true"
          decoding="async"
          className="block h-auto w-full select-none"
        />
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-navy-950 to-transparent"
          aria-hidden="true"
        />
      </div>
    </section>
  );
}
