import { Quote, ShieldCheck } from 'lucide-react';
import { CtaBand } from '../components/common/CtaBand';
import { PageContainer } from '../components/common/PageContainer';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { SectionTitle } from '../components/common/SectionTitle';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { PageHero } from '../components/layout/PageHero';
import { TestimonialCarousel } from '../components/testimonials/TestimonialCarousel';
import { VideoPlaceholderCard } from '../components/testimonials/VideoPlaceholderCard';
import { useI18n } from '../i18n';
import { buildWhatsAppUrl, getWhatsAppMessages } from '../utils/whatsapp';

const videoPlaceholders = [
  { number: '01', tone: 'navy' as const },
  { number: '02', tone: 'sky' as const },
  { number: '03', tone: 'green' as const },
];

export default function TestimonialsPage() {
  const { t, locale } = useI18n();
  return (
    <div className="page-enter">
      <PageHero
        eyebrow={t.testimonials.hero.eyebrow}
        currentLabel={t.testimonials.hero.currentLabel}
        title={t.testimonials.hero.title}
        description={t.testimonials.hero.description}
        index="04"
        icon={Quote}
      />

      <section className="bg-card py-16 lg:py-24">
        <PageContainer>
          <div className="flex flex-col gap-5 rounded-[1.75rem] border border-line bg-surface p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6 lg:px-8">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-card text-ink-soft shadow-soft">
              <ShieldCheck className="size-[20px]" strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-[0.96rem] font-extrabold text-ink">
                {t.testimonials.transparencyTitle}
              </p>
              <p className="mt-1.5 max-w-[880px] text-[0.89rem] leading-6 text-muted">
                {t.testimonials.transparencyText}
              </p>
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-[920px] text-center lg:mt-20">
            <SectionTitle
              align="center"
              eyebrow={t.testimonials.carouselEyebrow}
              title={
                <>
                  {t.testimonials.carouselTitleBefore}
                  <span className="text-accent-ink">{t.testimonials.carouselTitleAccent}</span>
                </>
              }
              description={t.testimonials.carouselDescription}
            />
          </div>

          <div className="mt-10">
            <TestimonialCarousel tone="light" />
          </div>

          <div className="mx-auto mt-12 flex max-w-[920px] flex-col items-start justify-between gap-6 rounded-[1.75rem] border border-line bg-surface p-6 sm:p-8 lg:flex-row lg:items-center">
            <div>
              <p className="font-display text-[1.16rem] font-extrabold tracking-[-0.025em] text-ink">
                {t.testimonials.shareTitle}
              </p>
              <p className="mt-2 max-w-[560px] text-[0.88rem] leading-6 text-muted">
                {t.testimonials.shareText}
              </p>
            </div>
            <PrimaryButton
              href={buildWhatsAppUrl(getWhatsAppMessages(locale).review)}
              target="_blank"
              rel="noopener noreferrer"
              icon={<WhatsAppIcon className="size-[19px]" />}
              iconAfter={false}
              className="shrink-0"
            >
              {t.testimonials.shareCta}
            </PrimaryButton>
          </div>
        </PageContainer>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <PageContainer>
          <SectionTitle
            eyebrow={t.testimonials.videoEyebrow}
            title={
              <>
                {t.testimonials.videoTitleBefore}
                <span className="text-accent-ink">{t.testimonials.videoTitleAccent}</span>
              </>
            }
            description={t.testimonials.videoDescription}
          />

          <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-12 lg:gap-6">
            {videoPlaceholders.map((video) => (
              <VideoPlaceholderCard key={video.number} number={video.number} tone={video.tone} />
            ))}
          </div>
        </PageContainer>
      </section>

      <div className="bg-surface pb-20 pt-2 lg:pb-24">
        <CtaBand
          title={t.testimonials.ctaTitle}
          description={t.testimonials.ctaDescription}
        />
      </div>
    </div>
  );
}
