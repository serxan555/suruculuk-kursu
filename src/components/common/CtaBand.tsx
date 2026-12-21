import { CalendarCheck } from 'lucide-react';
import { useId } from 'react';
import { Link } from 'react-router-dom';
import { useI18n } from '../../i18n';
import { PageContainer } from './PageContainer';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

interface CtaBandProps {
  title?: string;
  description?: string;
  className?: string;
}

export function CtaBand({
  title,
  description,
  className,
}: CtaBandProps) {
  const headingId = useId();
  const { t, path } = useI18n();
  const heading = title ?? t.cta.title;
  const text = description ?? t.cta.description;

  return (
    <section aria-labelledby={headingId} className={className}>
      <PageContainer>
        <div
          data-surface="dark"
          className="navy-backdrop relative isolate overflow-hidden rounded-[2rem] border border-white/10 p-7 text-white shadow-lift sm:rounded-[2.5rem] sm:p-10 lg:p-14"
        >
          <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -right-20 -top-28 size-[420px] rounded-full border border-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -right-4 top-6 size-[280px] rounded-full border border-dashed border-white/10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 right-16 size-64 rounded-full bg-amber-500/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[760px]">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-400/25 bg-amber-400/10 px-3.5 py-2 text-[0.7rem] font-extrabold uppercase tracking-[0.15em] text-amber-500">
              <CalendarCheck className="size-3.5" aria-hidden="true" />
              {t.cta.badge}
            </p>
            <h2
              id={headingId}
              className="font-display text-[clamp(2rem,4.2vw,3.65rem)] font-extrabold leading-[1.07] tracking-[-0.04em] text-white"
            >
              {heading}
            </h2>
            <p className="mt-5 max-w-[620px] text-[0.98rem] leading-7 text-navy-100/85 sm:text-[1.05rem] sm:leading-8">
              {text}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <PrimaryButton to={`${path.contact}#qeydiyyat`} size="lg" className="sm:min-w-[190px]">
                {t.cta.register}
              </PrimaryButton>
              <SecondaryButton to={path.exam} variant="light">
                {t.cta.startExam}
              </SecondaryButton>
            </div>
            <p className="mt-5 text-[0.8rem] leading-6 text-white/65">
              {t.cta.privacy}{' '}
              <Link
                to={path.contact}
                className="link-underline rounded-sm font-bold text-white/80 hover:text-white"
              >
                {t.cta.howItWorks}
              </Link>
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
