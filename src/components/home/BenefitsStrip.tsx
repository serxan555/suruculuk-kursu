import { benefits } from '../../data/benefits';
import { PageContainer } from '../common/PageContainer';
import { BenefitCard } from './BenefitCard';

export function BenefitsStrip() {
  return (
    <section aria-label="SS.555-in üstünlükləri" className="relative z-20 -mt-8 lg:-mt-12">
      <PageContainer>
        <div className="grid gap-3 sm:grid-cols-2 lg:gap-4 xl:grid-cols-4">
          {benefits.map((benefit) => (
            <BenefitCard key={benefit.title} benefit={benefit} />
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
