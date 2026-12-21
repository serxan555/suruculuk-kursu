import { Quote, ShieldCheck } from 'lucide-react';
import { CtaBand } from '../components/common/CtaBand';
import { PageContainer } from '../components/common/PageContainer';
import { PrimaryButton } from '../components/common/PrimaryButton';
import { SectionTitle } from '../components/common/SectionTitle';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { PageHero } from '../components/layout/PageHero';
import { TestimonialCarousel } from '../components/testimonials/TestimonialCarousel';
import { VideoPlaceholderCard } from '../components/testimonials/VideoPlaceholderCard';
import { buildWhatsAppUrl, whatsappMessages } from '../utils/whatsapp';

const videoPlaceholders = [
  { number: '01', tone: 'navy' as const },
  { number: '02', tone: 'sky' as const },
  { number: '03', tone: 'green' as const },
];

export default function TestimonialsPage() {
  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Rəylər"
        currentLabel="Rəylər"
        title="Tələbələrimizin uğur hekayələri"
        description="Real tələbə təcrübələri. Yalnız təsdiqlənmiş rəyləri və uğur hekayələrini dərc edirik."
        index="04"
        icon={Quote}
      />

      <section className="bg-white py-16 lg:py-24">
        <PageContainer>
          <div className="flex flex-col gap-5 rounded-[1.75rem] border border-navy-900/[0.07] bg-surface p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6 lg:px-8">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-2xl bg-white text-navy-900 shadow-soft">
              <ShieldCheck className="size-[20px]" strokeWidth={2} aria-hidden="true" />
            </span>
            <div>
              <p className="font-display text-[0.96rem] font-extrabold text-navy-950">
                Şəffaflıq prinsipi
              </p>
              <p className="mt-1.5 max-w-[880px] text-[0.89rem] leading-6 text-muted">
                Bu səhifədə yalnız tələbənin razılığı ilə toplanmış, təsdiqlənmiş real rəylər dərc
                olunur. Hazırda təsdiqlənmiş rəy məlumatı əlavə edilməyib — aşağıdakı kartlar
                gələcək rəylər üçün nümunə formatıdır. Uydurma ad, foto, rəy və ya reytinq
                göstərilmir.
              </p>
            </div>
          </div>

          <div className="mx-auto mt-14 max-w-[920px] text-center lg:mt-20">
            <SectionTitle
              align="center"
              eyebrow="Rəy karuseli"
              title={
                <>
                  Real təcrübələr,{' '}
                  <span className="text-navy-700">təsdiqlənmiş sözlərlə.</span>
                </>
              }
              description="Tələbələrimizin təcrübələri toplandıqca bu karuseldə yer alacaq. Rəylər real foto, ad və kurs məlumatı ilə birlikdə göstəriləcək."
            />
          </div>

          <div className="mt-10">
            <TestimonialCarousel tone="light" />
          </div>

          <div className="mx-auto mt-12 flex max-w-[920px] flex-col items-start justify-between gap-6 rounded-[1.75rem] border border-navy-900/[0.07] bg-surface p-6 sm:p-8 lg:flex-row lg:items-center">
            <div>
              <p className="font-display text-[1.16rem] font-extrabold tracking-[-0.025em] text-navy-950">
                Təcrübənizi paylaşmaq istəyirsiniz?
              </p>
              <p className="mt-2 max-w-[560px] text-[0.88rem] leading-6 text-muted">
                Rəyinizi WhatsApp vasitəsilə göndərə bilərsiniz. Yayımdan əvvəl mətn və foto
                barədə sizinlə əlaqə saxlanılacaq.
              </p>
            </div>
            <PrimaryButton
              href={buildWhatsAppUrl(whatsappMessages.review)}
              target="_blank"
              rel="noopener noreferrer"
              icon={<WhatsAppIcon className="size-[19px]" />}
              iconAfter={false}
              className="shrink-0"
            >
              Rəyinizi göndərin
            </PrimaryButton>
          </div>
        </PageContainer>
      </section>

      <section className="bg-surface py-20 lg:py-28">
        <PageContainer>
          <SectionTitle
            eyebrow="Video rəylər"
            title={
              <>
                Təcrübəni{' '}
                <span className="text-navy-700">canlı eşidin.</span>
              </>
            }
            description="Real video rəylər yalnız məzunun razılığı alındıqdan sonra əlavə olunacaq. Hazırda bu bölmə nümunə yer tutucularından ibarətdir."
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
          title="Növbəti uğur hekayəsi sizin ola bilər."
          description="İlk addımı atın: qeydiyyat formasını doldurun, müraciətiniz WhatsApp-da hazır mesaj kimi açılsın. Təlim yolu sizin tempinizlə qurulsun."
        />
      </div>
    </div>
  );
}
