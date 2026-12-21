import { ArrowLeft, Compass, Route } from 'lucide-react';
import { PageContainer } from '../components/common/PageContainer';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { SecondaryButton } from '../components/common/SecondaryButton';
import { PageHero } from '../components/layout/PageHero';
import { useI18n } from '../i18n';

export default function NotFoundPage() {
  const { t, path } = useI18n();
  return (
    <div className="page-enter">
      <PageHero
        eyebrow={t.notFound.eyebrow}
        currentLabel="404"
        title={t.notFound.title}
        description={t.notFound.description}
        index="404"
        icon={Compass}
      />
      <section className="bg-surface py-16 lg:py-24">
        <PageContainer>
          <div className="mx-auto max-w-[660px] rounded-[2rem] border border-line bg-card p-7 text-center shadow-soft sm:p-10">
            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-tint text-ink-soft">
              <Route className="size-7" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-[1.6rem] font-extrabold leading-tight tracking-[-0.035em] text-ink sm:text-[1.9rem]">
              {t.notFound.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-[480px] text-[0.93rem] leading-7 text-muted">
              {t.notFound.text}
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <PrimaryButton
                to={path.home}
                icon={<ArrowLeft className="size-4" strokeWidth={2.2} aria-hidden="true" />}
                iconAfter={false}
              >
                {t.notFound.home}
              </PrimaryButton>
              <SecondaryButton to={path.programs}>{t.notFound.programs}</SecondaryButton>
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
