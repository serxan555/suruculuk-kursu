import { ArrowLeft, Compass, Route } from 'lucide-react';
import { PageContainer } from '../components/common/PageContainer';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { SecondaryButton } from '../components/common/SecondaryButton';
import { PageHero } from '../components/layout/PageHero';

export default function NotFoundPage() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Səhifə tapılmadı"
        currentLabel="404"
        title="Yoldan azdınız?"
        description="Axtardığınız səhifə tapılmadı və ya ünvanı dəyişdirilmişdir. Narahat olmayın — doğru istiqamətə birlikdə qayıdaq."
        index="404"
        icon={Compass}
      />
      <section className="bg-surface py-16 lg:py-24">
        <PageContainer>
          <div className="mx-auto max-w-[660px] rounded-[2rem] border border-navy-900/[0.07] bg-white p-7 text-center shadow-soft sm:p-10">
            <span className="mx-auto flex size-14 items-center justify-center rounded-2xl bg-navy-50 text-navy-900">
              <Route className="size-7" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <h2 className="mt-5 font-display text-[1.6rem] font-extrabold leading-tight tracking-[-0.035em] text-navy-950 sm:text-[1.9rem]">
              Axtardığınız ünvanı tapa bilmədik.
            </h2>
            <p className="mx-auto mt-3 max-w-[480px] text-[0.93rem] leading-7 text-muted">
              Ana səhifəyə qayıdıb təlim proqramı, təlimçilər və ya onlayn imtahan bölmələrinə
              keçə bilərsiniz.
            </p>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <PrimaryButton
                to="/"
                icon={<ArrowLeft className="size-4" strokeWidth={2.2} aria-hidden="true" />}
                iconAfter={false}
              >
                Ana səhifəyə qayıt
              </PrimaryButton>
              <SecondaryButton to="/telim-proqrami">Təlim proqramına bax</SecondaryButton>
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
