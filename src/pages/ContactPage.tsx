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
import { DecodeText } from '../components/common/DecodeText';
import { PageContainer } from '../components/common/PageContainer';
import { PageHero } from '../components/layout/PageHero';
import { InstagramIcon } from '../components/common/InstagramIcon';
import { WhatsAppIcon } from '../components/common/WhatsAppIcon';
import { siteConfig } from '../config/site';
import { courseOptions } from '../data/registration';
import { useI18n } from '../i18n';
import { buildWhatsAppUrl, getWhatsAppMessages } from '../utils/whatsapp';

export default function ContactPage() {
  const [searchParams] = useSearchParams();
  const { t, locale } = useI18n();
  const requestedCourse = searchParams.get('kurs') ?? '';
  const initialCourse = courseOptions[locale].some((option) => option.value === requestedCourse)
    ? requestedCourse
    : '';
  const { contact } = siteConfig;
  const whatsappUrl = buildWhatsAppUrl(getWhatsAppMessages(locale).general);
  const address = contact.addressOverride || t.contact.address;

  return (
    <div className="page-enter">
      <PageHero
        eyebrow={t.contact.hero.eyebrow}
        currentLabel={t.contact.hero.currentLabel}
        title={t.contact.hero.title}
        description={t.contact.hero.description}
        index="06"
        icon={Send}
      />

      <section className="bg-surface py-14 sm:py-16 lg:py-24">
        <PageContainer>
          <div className="grid items-start gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10 xl:gap-12">
            {/* Qeydiyyat formu — DOM-da birinci, mobil görünüşdə yuxarıda. */}
            <div id="qeydiyyat" className="scroll-mt-28 lg:order-2">
              <div className="rounded-[2rem] border border-line bg-card p-5 shadow-card sm:p-8 lg:p-9 xl:p-10">
                <p className="eyebrow-chip border border-amber-600/15 bg-amber-soft text-accent-ink">
                  <span className="size-1.5 rounded-full bg-neon-600" aria-hidden="true" />
                  {t.contact.formEyebrow}
                </p>
                <h2 className="mt-4 font-display text-[clamp(1.85rem,3.2vw,2.45rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-ink">
                  {t.contact.formTitle}
                </h2>
                <p className="mt-3 max-w-[560px] text-[0.92rem] leading-7 text-muted">
                  {t.contact.formDescription}
                </p>

                <RegistrationForm
                  key={initialCourse || 'default'}
                  initialCourse={initialCourse}
                />
              </div>

              <div className="mt-5 rounded-[1.75rem] border border-line bg-card/75 p-5 sm:p-6">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="size-[18px] text-accent-ink" strokeWidth={2} aria-hidden="true" />
                  <h3 className="font-display text-[0.98rem] font-extrabold text-ink">
                    {t.contact.howTitle}
                  </h3>
                </div>
                <ol className="mt-4 grid gap-4 sm:grid-cols-3 sm:gap-4">
                  {t.contact.steps.map((step, index) => (
                    <li key={step.title}>
                      <span className="flex size-7 items-center justify-center rounded-full bg-navy-950 font-display text-[0.68rem] font-extrabold text-amber-500">
                        {index + 1}
                      </span>
                      <p className="mt-2.5 font-display text-[0.85rem] font-extrabold text-ink">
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
                <p className="inline-flex items-center gap-2.5 text-[0.7rem] font-extrabold uppercase tracking-[0.16em] text-accent-ink">
                  <span className="h-2 w-2 rounded-full bg-neon-500" aria-hidden="true" />
                  {t.contact.directEyebrow}
                </p>
                <h2 className="mt-3 font-display text-[clamp(1.85rem,3.2vw,2.5rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-ink">
                  {t.contact.directLead}
                  <span className="text-accent-ink">{t.contact.directAccent}</span>
                </h2>
                <p className="mt-3 max-w-[480px] text-[0.94rem] leading-7 text-muted">
                  {t.contact.directDescription}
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
                      {t.contact.whatsappTitle}
                    </h3>
                    <p className="mt-1.5 text-[0.83rem] leading-6 text-navy-100/75">
                      {t.contact.whatsappText}
                    </p>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-amber-500 px-4 py-2.5 font-display text-[0.8rem] font-extrabold text-navy-950 transition hover:bg-amber-400"
                    >
                      <DecodeText text={t.contact.whatsappCta} />
                      <ArrowUpRight
                        className="size-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={2.2}
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-line bg-card p-5 shadow-soft sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-tint text-ink-soft">
                    <Phone className="size-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.02rem] font-extrabold tracking-[-0.02em] text-ink">
                      {t.contact.phoneTitle}
                    </h3>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="link-underline mt-1.5 inline-flex items-center gap-2 rounded-sm font-display text-[1.06rem] font-extrabold text-ink"
                    >
                      {contact.phoneNumber}
                      <WhatsAppIcon className="size-[17px] text-[#1f9d55]" />
                    </a>
                    <p className="mt-1.5 text-[0.82rem] leading-6 text-muted">
                      {t.contact.phoneText}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-line bg-card p-5 shadow-soft sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-tint text-ink-soft">
                    <Mail className="size-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.02rem] font-extrabold tracking-[-0.02em] text-ink">
                      {t.contact.emailTitle}
                    </h3>
                    <a
                      href={`mailto:${contact.email}`}
                      className="link-underline mt-1.5 inline-block break-all rounded-sm font-display text-[0.98rem] font-extrabold text-ink"
                    >
                      {contact.email}
                    </a>
                    <p className="mt-1.5 text-[0.82rem] leading-6 text-muted">
                      {t.contact.emailText}
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-[1.5rem] border border-line bg-card p-5 shadow-soft sm:p-6">
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-tint text-ink-soft">
                    <InstagramIcon className="size-5" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.02rem] font-extrabold tracking-[-0.02em] text-ink">
                      {t.contact.instagramTitle}
                    </h3>
                    {contact.instagramUrl ? (
                      <a
                        href={contact.instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="link-underline mt-1.5 inline-flex items-center gap-1.5 rounded-sm font-display text-[0.92rem] font-extrabold text-ink"
                      >
                        {contact.instagramHandle}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <p className="mt-1.5 text-[0.84rem] font-semibold leading-6 text-muted">
                        {t.contact.instagramFallback}
                      </p>
                    )}
                    {contact.instagramUrl && (
                      <p className="mt-1.5 text-[0.82rem] leading-6 text-muted">
                         {t.contact.instagramText}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              <a
                href={contact.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group block rounded-[1.5rem] border border-line bg-card p-5 shadow-soft transition duration-300 hover:border-line-strong hover:shadow-card sm:p-6"
              >
                <div className="flex items-start gap-4">
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-tint text-ink-soft transition duration-300 group-hover:bg-amber-500 group-hover:text-navy-950">
                    <MapPin className="size-5" strokeWidth={1.9} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-display text-[1.02rem] font-extrabold tracking-[-0.02em] text-ink">
                      {t.contact.addressTitle}
                    </h3>
                    <p className="mt-1.5 font-display text-[1rem] font-extrabold leading-6 text-ink">
                      {address}
                    </p>
                    <span className="mt-2 inline-flex items-center gap-1.5 font-display text-[0.8rem] font-extrabold text-accent-ink">
                      <DecodeText text={t.contact.openMaps} />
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
