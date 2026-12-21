import { Mail, MapPin, Phone, Send } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getFooterProgramLinks, getMainNav } from '../../config/navigation';
import { siteConfig } from '../../config/site';
import { useI18n } from '../../i18n';
import { buildWhatsAppUrl, getWhatsAppMessages } from '../../utils/whatsapp';
import { DecodeText } from '../common/DecodeText';
import { Logo } from '../common/Logo';
import { PageContainer } from '../common/PageContainer';
import { WhatsAppIcon } from '../common/WhatsAppIcon';
import { InstagramIcon } from '../common/InstagramIcon';
import { YouTubeIcon } from '../common/YouTubeIcon';

export function Footer() {
  const year = new Date().getFullYear();
  const { contact } = siteConfig;
  const { t, path, locale } = useI18n();
  const mainNav = getMainNav(locale);
  const footerProgramLinks = getFooterProgramLinks(locale);
  const whatsappUrl = buildWhatsAppUrl(getWhatsAppMessages(locale).general);
  const address = contact.addressOverride || t.contact.address;

  return (
    <footer data-surface="dark" className="relative overflow-hidden bg-navy-950 text-white">
      <div
        className="pointer-events-none absolute -right-32 -top-36 size-[480px] rounded-full bg-amber-500/[0.07] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-amber-400/55 to-transparent"
        aria-hidden="true"
      />
      <PageContainer className="relative z-10 pb-8 pt-16 lg:pb-9 lg:pt-20">
        <div className="grid gap-11 lg:grid-cols-[1.35fr_0.72fr_0.95fr_1.05fr] lg:gap-10 xl:gap-16">
          <div className="max-w-[340px]">
            <Link to={path.home} className="inline-flex rounded-2xl">
              <Logo variant="footer" />
            </Link>
            <p className="mt-6 text-[0.93rem] leading-7 text-navy-100/70">
              {t.footer.description}
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.footer.whatsappAria}
                className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-amber-400/50 hover:bg-amber-400/10 hover:text-amber-300"
              >
                <WhatsAppIcon className="size-5" />
              </a>
              {contact.instagramUrl && (
                <a
                  href={contact.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer.instagramAria}
                  className="group/instagram relative inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition duration-300 hover:border-transparent"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-full bg-[linear-gradient(45deg,#f9ce34_0%,#ee2a7b_48%,#6228d7_100%)] opacity-0 transition-opacity duration-300 group-hover/instagram:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-[1.5px] rounded-full bg-[#1a1733] opacity-0 transition-opacity duration-300 group-hover/instagram:opacity-100"
                  />
                  <InstagramIcon className="relative size-5 transition-colors duration-300 group-hover/instagram:text-[#ff8fab]" />
                </a>
              )}
              {contact.youtubeUrl && (
                <a
                  href={contact.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t.footer.youtubeAria}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#ff4b4b]/60 hover:bg-[#ff1f1f]/10 hover:text-[#ff8d8d]"
                >
                  <YouTubeIcon className="size-5" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h2 className="font-display text-[0.78rem] font-extrabold uppercase tracking-[0.17em] text-white/60">
              {t.footer.pagesTitle}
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
              <li>
                <Link
                  to={`${path.home}#partnyorlar`}
                  className="link-underline rounded-sm text-[0.9rem] font-semibold text-navy-100/80 transition hover:text-white"
                >
                  {t.footer.partners}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="font-display text-[0.78rem] font-extrabold uppercase tracking-[0.17em] text-white/60">
              {t.footer.trainingTitle}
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
              {t.footer.contactTitle}
            </h2>
            <ul className="mt-5 space-y-4 text-[0.88rem] leading-6 text-navy-100/75">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden="true" />
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline rounded-sm font-semibold hover:text-white"
                >
                  {contact.phoneNumber}
                  <span className="mt-0.5 block text-[0.72rem] font-medium text-white/55 no-underline">
                    {t.footer.writeWhatsApp}
                  </span>
                </a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden="true" />
                <a
                  href={`mailto:${contact.email}`}
                  className="link-underline break-all rounded-sm font-semibold hover:text-white"
                >
                  {contact.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 size-4 shrink-0 text-amber-500" aria-hidden="true" />
                <a
                  href={contact.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-underline rounded-sm font-semibold hover:text-white"
                >
                  {address}
                </a>
              </li>
            </ul>
            <Link
              to={`${path.contact}#qeydiyyat`}
              className="group mt-6 inline-flex items-center gap-2 rounded-sm text-[0.88rem] font-extrabold text-amber-500 transition hover:text-amber-300"
            >
              <DecodeText text={t.footer.sendRequest} />
              <Send className="size-4 transition group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-[0.76rem] leading-6 text-white/60 sm:flex-row sm:items-center sm:justify-between lg:mt-16">
          <p>© {year} {t.common.brandName}. {t.footer.rights}</p>
          <p>{t.footer.privacyNote}</p>
        </div>
      </PageContainer>
    </footer>
  );
}
