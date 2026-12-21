import type { LucideIcon } from 'lucide-react';
import { useI18n } from '../../i18n';
import { PageContainer } from '../common/PageContainer';
import { Breadcrumb } from '../common/Breadcrumb';

interface PageHeroProps {
  eyebrow: string;
  currentLabel: string;
  title: string;
  description: string;
  index: string;
  icon: LucideIcon;
}

export function PageHero({
  eyebrow,
  currentLabel,
  title,
  description,
  index,
  icon: Icon,
}: PageHeroProps) {
  const { t, path } = useI18n();
  return (
    <section
      data-surface="dark"
      className="navy-backdrop relative isolate overflow-hidden text-white"
    >
      <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -right-24 -top-24 size-[440px] rounded-full border border-white/10 sm:size-[560px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-10 top-8 size-[300px] rounded-full border border-dashed border-white/10 sm:size-[380px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-24 size-72 rounded-full bg-amber-500/10 blur-3xl"
        aria-hidden="true"
      />

      <PageContainer className="relative z-10 pb-14 pt-7 sm:pb-16 sm:pt-9 lg:pb-20 lg:pt-11">
        <Breadcrumb
          items={[{ label: t.common.home, to: path.home }, { label: currentLabel }]}
        />

        <div className="mt-7 grid items-end gap-10 sm:mt-9 lg:grid-cols-[minmax(0,1fr)_260px] lg:gap-14">
          <div className="max-w-[920px]">
            <p className="inline-flex items-center gap-2.5 text-[0.72rem] font-extrabold uppercase tracking-[0.17em] text-amber-500">
              <span className="h-2 w-2 rounded-full bg-neon-400" aria-hidden="true" />
              {eyebrow}
              <span className="text-white/65">/</span>
              <span className="text-white/60">{index}</span>
            </p>
            <h1 className="mt-4 font-display text-[clamp(2.1rem,5vw,4.1rem)] font-extrabold leading-[1.06] tracking-[-0.042em] text-white">
              {title}
            </h1>
            <p className="mt-5 max-w-[720px] text-[1rem] leading-7 text-navy-100/85 sm:text-[1.08rem] sm:leading-8">
              {description}
            </p>
          </div>

          <div className="hidden justify-end lg:flex" aria-hidden="true">
            <div className="relative flex size-[228px] flex-col justify-between overflow-hidden rounded-[2.25rem] border border-white/10 bg-white/[0.055] p-5 backdrop-blur-sm">
              <div className="flex items-center justify-between">
                <span className="text-[0.62rem] font-extrabold uppercase tracking-[0.18em] text-white/60">
                  SS.555
                </span>
                <span className="size-2 rounded-full bg-neon-400" />
              </div>
              <Icon
                className="absolute left-1/2 top-1/2 size-24 -translate-x-1/2 -translate-y-1/2 text-amber-500"
                strokeWidth={1.25}
              />
              <div className="flex items-end justify-between">
                <span className="text-[0.65rem] font-bold uppercase tracking-[0.14em] text-white/60">
                  {t.common.unitLabel}
                </span>
                <span className="font-display text-5xl font-extrabold leading-none tracking-[-0.06em] text-white/90">
                  {index}
                </span>
              </div>
            </div>
          </div>
        </div>
      </PageContainer>

      <div className="h-1 w-full bg-gradient-to-r from-amber-500 via-amber-400/70 to-transparent" aria-hidden="true" />
    </section>
  );
}
