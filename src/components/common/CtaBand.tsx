import { CalendarCheck } from 'lucide-react';
import { useId } from 'react';
import { Link } from 'react-router-dom';
import { PageContainer } from './PageContainer';
import { PrimaryButton } from './PrimaryButton';
import { SecondaryButton } from './SecondaryButton';

interface CtaBandProps {
  title?: string;
  description?: string;
  className?: string;
}

export function CtaBand({
  title = 'Sükan arxasındakı yeriniz sizi gözləyir.',
  description = 'İlk addımı atın: qeydiyyat formasını doldurun, müraciətiniz WhatsApp-da hazır mesaj kimi açılsın. Komandamız növbəti addımları sizinlə birlikdə planlaşdıracaq.',
  className,
}: CtaBandProps) {
  const headingId = useId();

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
            className="pointer-events-none absolute -bottom-24 right-16 size-64 rounded-full bg-neon-500/20 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative z-10 max-w-[760px]">
            <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-neon-400/25 bg-neon-400/10 px-3.5 py-2 text-[0.7rem] font-extrabold uppercase tracking-[0.15em] text-neon-300">
              <CalendarCheck className="size-3.5" aria-hidden="true" />
              Qeydiyyat açıqdır
            </p>
            <h2
              id={headingId}
              className="font-display text-[clamp(2rem,4.2vw,3.65rem)] font-extrabold leading-[1.07] tracking-[-0.04em] text-white"
            >
              {title}
            </h2>
            <p className="mt-5 max-w-[620px] text-[0.98rem] leading-7 text-navy-100/85 sm:text-[1.05rem] sm:leading-8">
              {description}
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <PrimaryButton to="/elaqe#qeydiyyat" size="lg" className="sm:min-w-[190px]">
                Qeydiyyatdan keç
              </PrimaryButton>
              <SecondaryButton to="/online-imtahan" variant="light">
                Onlayn imtahandan başla
              </SecondaryButton>
            </div>
            <p className="mt-5 text-[0.8rem] leading-6 text-white/65">
              Form məlumatları serverdə saxlanmır.{' '}
              <Link
                to="/elaqe"
                className="link-underline rounded-sm font-bold text-white/80 hover:text-white"
              >
                Qeydiyyatın necə işlədiyinə baxın
              </Link>
            </p>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
