import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { footerProgramLinks, mainNav } from '../../config/navigation';
import { siteConfig } from '../../config/site';
import { assetPath } from '../../utils/assetPath';
import { buildWhatsAppUrl, whatsappMessages } from '../../utils/whatsapp';
import { PageContainer } from '../common/PageContainer';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { InstagramIcon } from '../common/InstagramIcon';
import { YouTubeIcon } from '../common/YouTubeIcon';

export function Footer() {
  const year = new Date().getFullYear();
  const { contact } = siteConfig;
  const whatsappUrl = buildWhatsAppUrl(whatsappMessages.general);

  return (
    <footer data-surface="dark" className="relative overflow-hidden bg-navy-950 text-white">
      <div
        className="pointer-events-none absolute -right-32 -top-36 size-[480px] rounded-full bg-neon-500/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-neon-400/55 to-transparent"
        aria-hidden="true"
      />
      <PageContainer className="relative z-10 pb-8 pt-16 lg:pb-9 lg:pt-20">
        <div className="grid gap-11 lg:grid-cols-[1.35fr_0.72fr_0.95fr_1.05fr] lg:gap-10 xl:gap-16">
          <div className="max-w-[340px]">
            <Link
              to="/"
              className="inline-flex rounded-[1.5rem] bg-white p-3 shadow-[0_16px_34px_-20px_rgba(0,0,0,0.7)] transition duration-300 hover:-translate-y-0.5 hover:shadow-lift"
            >
              <img
                src={assetPath('/images/brand/ss555-logo-full.webp')}
                alt="SS.555 DRİVİNG COURSE — ana səhifə"
                width={512}
                height={600}
                loading="lazy"
                decoding="async"
                className="h-auto w-[118px] select-none sm:w-[128px]"
              />
            </Link>
            <p className="mt-6 text-[0.93rem] leading-7 text-navy-100/70">
              Nəzəri hazırlıq, praktiki sürüş və imtahana hazırlıq. Məqsədimiz sadəcə imtahandan
              keçmək deyil — yolda güvənlə qərar verməyi öyrətməkdir.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp ilə əlaqə saxlayın"
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-neon-400/50 hover:bg-neon-400/10 hover:text-neon-300"
              >
                <WhatsAppIcon className="size-5" />
              </a>
              {contact.instagramUrl && (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SS.555-in Instagram səhifəsi"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-neon-400/50 hover:bg-neon-400/10 hover:text-neon-300"
                >
                  <InstagramIcon className="size-5" />
                </a>
              )}
              {contact.youtubeUrl && (
                <a
                  href={contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="SS.555-in YouTube kanalı"
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#ff4b4b]/60 hover:bg-[#ff1f1f]/10 hover:text-[#ff8d8d]"
                >
                  <YouTubeIcon className="size-5" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h2 className="font-display text-[0.78rem] font-extrabold uppercase tracking-[0.17em] text-white/60">
              Səhifələr
            </h2>
            <ul className="mt-5 space-y-3.5">
              {mainNav.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="link-underline rounded-sm text-[0.9rem] font-semibold text-navy-100/80 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[0.78rem] font-extrabold uppercase tracking-[0.17em] text-white/60">
              Təlim
            </h2>
            <ul className="mt-5 space-y-3.5">
              {footerProgramLinks.map((item) => (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className="link-underline rounded-sm text-[0.9rem] font-semibold text-navy-100/80 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[0.78rem] font-extrabold uppercase tracking-[0.17em] text-white/60">
              Əlaqə
            </h2>
            <ul className="mt-5 space-y-4 text-[0.88rem] leading-6 text-navy-100/75">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-neon-400" aria-hidden="true" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline rounded-sm font-semibold hover:text-white"
                >
                  {contact.phoneNumber}
                  <span className="mt-0.5 block text-[0.72rem] font-medium text-white/55 no-underline">
                    WhatsApp ilə yaz
                  </span>
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-neon-400" aria-hidden="true" />
                <a
                  href={`mailto:${contact.email}`}
                  className="link-underline break-all rounded-sm font-semibold hover:text-white"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-neon-400" aria-hidden="true" />
                <a
                  href={contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline rounded-sm font-semibold hover:text-white"
                >
                  {contact.address}
                </a>
              </li>
            </ul>
            <Link
              to="/elaqe#qeydiyyat"
              className="group mt-6 inline-flex items-center gap-2 rounded-sm text-[0.88rem] font-extrabold text-neon-300 transition hover:text-neon-200"
            >
              Müraciət göndər
              <Send className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.76rem] leading-6 text-white/60 sm:flex-row sm:items-center sm:justify-between lg:mt-16">
          <p>© {year} SS.555 Sürücülük Dərsləri. Bütün hüquqlar qorunur.</p>
          <p>Qeydiyyat məlumatları serverdə saxlanmır.</p>
        </div>
      </PageContainer>
    </footer>
  );
}
