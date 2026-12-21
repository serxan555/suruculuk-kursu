import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { MapPlaceholder } from '../components/contact/MapPlaceholder';
import { RegistrationForm } from '../components/contact/RegistrationForm';
import { PageContainer } from '../components/common/PageContainer';
import { PageHero } from '../components/layout/PageHero';
import { InstagramIcon } from '../components/common/InstagramIcon';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { siteConfig } from '../config/site';
import { courseOptions } from '../data/registration';
import { buildWhatsAppUrl, whatsappMessages } from '../utils/whatsapp';

const registrationSteps = [
  {
    title: 'Formu doldurun',
    text: 'Ad, telefon, kurs və dərs formatı barədə məlumatları qeyd edin.',
  },
  {
    title: 'WhatsApp açılır',
    text: 'Məlumatlarınız hazır mesaj mətninə çevrilir. Heç nə serverdə saxlanmır.',
  },
  {
    title: 'Mesajı göndərin',
    text: 'Mesajı yoxlayıb təsdiqləyin. Komandamız sizinlə əlaqə saxlasın.',
  },
];

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const requestedCourse = searchParams.get('kurs') ?? '';
  const initialCourse = courseOptions.some((option) => option.value === requestedCourse)
    ? requestedCourse
    : '';
  const { contact } = siteConfig;
  const whatsappUrl = buildWhatsAppUrl(whatsappMessages.general);

  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Əlaqə və qeydiyyat"
        currentLabel="Əlaqə"
        title="Sürücülük yolunda ilk addımını at!"
        description="Formu doldurun, müraciətiniz WhatsApp-da hazır mesaj kimi açılsın. Məlumatlarınız serverdə saxlanmır."
        index="06"
        icon={Send}
      />

      <section className="bg-surface py-14 sm:py-16 lg:py-24">
        <PageContainer>
          <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 xl:gap-12">
            {/* Qeydiyyat formu — DOM-da birinci, mobil görünüşdə yuxarıda. */}
            <div id="qeydiyyat" className="scroll-mt-28 lg:order-2">
              <div className="rounded-[2rem] border border-navy-900/[0.07] bg-white p-5 shadow-card sm:p-8 lg:p-9 xl:p-10">
                <p className="eyebrow-chip border border-neon-600/15 bg-neon-50 text-navy-700">
                  <span className="size-1.5 rounded-full bg-neon-600" aria-hidden="true" />
                  Qeydiyyat formu
                </p>
                <h2 className="mt-4 font-display text-[clamp(1.85rem,3.2vw,2.45rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-navy-950">
                  Müraciətinizi göndərin.
                </h2>
                <p className="mt-3 max-w-[560px] text-[0.92rem] leading-7 text-muted">
                  Sahələri doldurun — məlumatlarınız WhatsApp mesajına çevrilsin. Qeydiyyat
                  komandamızla yazışmadan sonra təsdiqlənir.
                </p>

                <RegistrationForm
                  key={initialCourse || 'default'}
                  initialCourse={initialCourse}
                />
              </div>

              <div className="mt-5 rounded-[1.75rem] border border-navy-900/[0.07] bg-white/75 p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="size-[18px] text-navy-700" strokeWidth={2} aria-hidden="true" />
                  <h3 className="font-display text-[0.98rem] font-extrabold text-navy-950">
                    Qeydiyyat necə işləyir?
                  </h3>
                </div>
                <ol className="mt-4 grid gap-4 sm:grid-cols-3 sm:gap-4">
                  {registrationSteps.map((step, index) => (
                    <li key={step.title}>
                      <span className="flex size-7 items-center justify-center rounded-full bg-navy-950 font-display text-[0.68rem] font-extrabold text-neon-400">
                        {index + 1}
                      </span>
                      <p className="mt-2.5 font-display text-[0.85rem] font-extrabold text-navy-950">
                        {step.title}
                      </p>
                      <p className="mt-1 text-[0.78rem] leading-5 text-muted">{step.text}</p>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Əlaqə kanalları */}
            <div className="space-y-5 lg:order-1">
              <div>
                <p className="inline-flex items-center gap-2.5 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-navy-700">
                  <span className="h-2 w-2 rounded-full bg-neon-500" aria-hidden="true" />
                  Birbaşa əlaqə
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-navy-950">
                  Sualınız var?{' '}
                  <span className="text-navy-700">Birbaşa bizimlə əlaqə saxlayın.</span>
                </h2>
                <p className="mt-3 max-w-[480px] text-[0.94rem] leading-7 text-muted">
                  Müraciətinizi WhatsApp ilə göndərə, e-poçt yaza və ya formu doldura
                  bilərsiniz.
                </p>
              </div>

              <div
                data-surface="dark"
                className="navy-backdrop relative overflow-hidden rounded-[1.5rem] border border-white/10 p-5 text-white shadow-card sm:p-6"
              >
                <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="relative z-10 flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-[#25d366] text-white shadow-[0_10px_25px_-12px_rgba(37,211,102,0.8)]">
                    <WhatsAppIcon className="size-6" />
                  </span>
                  <div>
                    <h3 className="font-display text-[1.04rem] font-extrabold tracking-[-0.02em] text-white">
                      WhatsApp ilə yazın
                    </h3>
                    <p className="mt-1.5 text-[0.83rem] leading-6 text-navy-100/75">
                      Sualınızı birbaşa komandamıza göndərin. Mesajınız hazır şəkildə açılır.
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-neon-500 px-4 py-2.5 font-display text-[0.8rem] font-extrabold text-navy-950 transition hover:bg-neon-400"
                    >
                      WhatsApp-da yaz
                      <ArrowUpRight
                        className="size-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-navy-900/[0.07] bg-white p-5 shadow-soft sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy-900">
                    <Phone className="size-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.02rem] font-extrabold tracking-[-0.02em] text-navy-950">
                      Telefon / WhatsApp
                    </h3>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline mt-1.5 inline-flex items-center gap-2 rounded-sm font-display text-[1.06rem] font-extrabold text-navy-950"
                    >
                      {contact.phoneNumber}
                      <WhatsAppIcon className="size-[17px] text-[#1f9d55]" />
                    </a>
                    <p className="mt-1.5 text-[0.82rem] leading-6 text-muted">
                      Nömrəyə klikləyəndə WhatsApp-da yazışma açılır.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-navy-900/[0.07] bg-white p-5 shadow-soft sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy-900">
                    <Mail className="size-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.02rem] font-extrabold tracking-[-0.02em] text-navy-950">
                      E-poçt
                    </h3>
                    <a
                      href={`mailto:${contact.email}`}
                      className="link-underline mt-1.5 inline-block break-all rounded-sm font-display text-[0.98rem] font-extrabold text-navy-950"
                    >
                      {contact.email}
                    </a>
                    <p className="mt-1.5 text-[0.82rem] leading-6 text-muted">
                      Suallarınızı e-poçtla da göndərə bilərsiniz.
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-navy-900/[0.07] bg-white p-5 shadow-soft sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy-900">
                    <InstagramIcon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.02rem] font-extrabold tracking-[-0.02em] text-navy-950">
                      Instagram
                    </h3>
                    {contact.instagramUrl ? (
                      <a
                        href={contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline mt-1.5 inline-flex items-center gap-1.5 rounded-sm font-display text-[0.92rem] font-extrabold text-navy-950"
                      >
                        {contact.instagramHandle}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="mt-1.5 text-[0.84rem] font-semibold leading-6 text-muted">
                        Instagram səhifəmiz əlavə olunacaq.
                      </p>
                    )}
                    {contact.instagramUrl && (
                      <p className="mt-1.5 text-[0.82rem] leading-6 text-muted">
                        Gündəlik paylaşımlar və yeni dərslər üçün bizi izləyin.
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-[1.5rem] border border-navy-900/[0.07] bg-white p-5 shadow-soft transition duration-300 hover:border-navy-900/20 hover:shadow-card sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy-900 transition duration-300 group-hover:bg-neon-500 group-hover:text-navy-950">
                    <MapPin className="size-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.02rem] font-extrabold tracking-[-0.02em] text-navy-950">
                      Ünvan
                    </h3>
                    <p className="mt-1.5 font-display text-[1rem] font-extrabold leading-6 text-navy-950">
                      {contact.address}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1.5 font-display text-[0.8rem] font-extrabold text-navy-700">
                      Google Maps-də aç
                      <ArrowUpRight
                        className="size-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </a>

              <MapPlaceholder />
            </div>
          </div>
        </PageContainer>
      </section>
    </div>
  );
}
