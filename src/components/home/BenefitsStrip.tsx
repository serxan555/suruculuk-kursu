import { benefits } from '../../data/benefits';
import { useI18n } from '../../i18n';
import { PageContainer } from '../common/PageContainer';
import { BenefitCard } from './BenefitCard';

export function BenefitsStrip() {
  const { t, locale } = useI18n();
  return (
    <section aria-label={t.benefits.sectionAria} className="relative z-20 -mt-8 lg:-mt-12">
      <PageContainer>
        <div className="grid gap-3 sm:grid-cols-2 lg:gap-4 xl:grid-cols-4">
          {benefits[locale].map((benefit) => (
            <BenefitCard key={benefit.title} benefit={benefit} />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
