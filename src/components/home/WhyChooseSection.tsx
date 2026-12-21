import { Compass, HeartHandshake, MessageSquareText, Route, Target } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageContainer } from '../common/PageContainer';
import { SecondaryButton } from '../common/SecondaryButton';
import { SectionTitle } from '../common/SectionTitle';
import { assetPath } from '../../utils/assetPath';

const reasons = [
  {
    icon: HeartHandshake,
    title: 'Fərdi yanaşma',
    text: 'Tələbənin hazırlığına və öyrənmə tempinə uyğun tədris planı.',
  },
  {
    icon: Compass,
    title: 'Müasir metodika',
    text: 'Nəzəriyyəni praktika ilə əlaqələndirən, mərhələli izah.',
  },
  {
    icon: Route,
    title: 'Real yol təcrübəsi',
    text: 'Şəhər hərəkəti, manevrlər və müxtəlif yol situasiyaları.',
  },
  {
    icon: MessageSquareText,
    title: 'Aydın ünsiyyət',
    text: 'Səhvin səbəbini izah edən, açıq rəyə əsaslanan yanaşma.',
  },
];

export function WhyChooseSection() {
  return (
    <section className="dot-grid relative overflow-hidden bg-surface py-20 lg:py-28">
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-surface via-surface/92 to-surface"
        aria-hidden="true"
      />
      <PageContainer className="relative z-10">
        <div className="grid items-center gap-14 lg:grid-cols-[0.94fr_1.06fr] lg:gap-16 xl:gap-20">
          <div className="relative mx-auto w-full max-w-[520px] lg:mx-0">
            <div
              className="pointer-events-none absolute -left-6 -top-6 size-36 rounded-full border-[18px] border-neon-500/25"
              aria-hidden="true"
            />
            <div className="relative overflow-hidden rounded-[2rem] bg-navy-100 shadow-card">
              <img
                src={assetPath('/images/driving-student.webp')}
                alt="Sükan arxasında gülümsəyən kursant — illüstrativ görüntü"
                loading="lazy"
                decoding="async"
                className="aspect-[4/5] w-full object-cover object-center"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-transparent to-transparent"
                aria-hidden="true"
              />
              <span className="absolute left-5 top-5 rounded-full bg-navy-950/60 px-3 py-1.5 text-[0.63rem] font-bold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
                İllüstrativ görüntü
              </span>
              <div className="absolute bottom-6 left-6 right-6 flex items-center gap-3 text-white">
                <span className="flex size-10 items-center justify-center rounded-full bg-neon-500 text-navy-950">
                  <Target className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[0.98rem] font-extrabold">Hədəf: güvənli sürücü</p>
                  <p className="mt-0.5 text-[0.76rem] text-white/70">Bilik, bacarıq və düzgün qərar</p>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-7 right-3 hidden w-[250px] rounded-2xl border border-navy-900/[0.07] bg-white p-5 shadow-lift sm:block lg:-right-7 xl:w-[274px]">
              <div className="flex items-start gap-3.5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-neon-500 text-navy-950">
                  <Target className="size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-[0.9rem] font-extrabold leading-snug text-navy-950">
                    Təhlükəsizliyə əsaslanan təlim
                  </p>
                  <p className="mt-1.5 text-[0.76rem] leading-5 text-muted">
                    Hər qərarın səbəbini anlayaraq irəliləyin.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <SectionTitle
              eyebrow="Niyə SS.555?"
              title={
                <>
                  Sadəcə sürməyi yox,{' '}
                  <span className="text-navy-700">yolda qərar verməyi</span> öyrədirik.
                </>
              }
              description="Sürücülük təlimini qaydalar toplusu kimi deyil, real həyatda tətbiq olunan bacarıq kimi qururuq. Hər dərs aydın məqsədlə başlayır və nəticə ilə yekunlaşır."
            />

            <div className="mt-9 grid gap-x-7 gap-y-7 sm:grid-cols-2">
              {reasons.map((reason) => {
                const Icon = reason.icon;
                return (
                  <div key={reason.title} className="flex gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-white text-navy-900 shadow-soft ring-1 ring-navy-900/[0.06]">
                      <Icon className="size-[21px]" strokeWidth={1.9} aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="font-display text-[1rem] font-extrabold tracking-[-0.02em] text-navy-950">
                        {reason.title}
                      </h3>
                      <p className="mt-1.5 text-[0.86rem] leading-6 text-muted">{reason.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
              <SecondaryButton to="/kurs-haqqinda">Kurs haqqında ətraflı</SecondaryButton>
              <Link
                to="/telimciler"
                className="link-underline rounded-sm font-display text-[0.9rem] font-extrabold text-navy-900"
              >
                Təlimçilərlə tanış ol
              </Link>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
