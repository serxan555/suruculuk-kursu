import { useI18n } from '../../i18n';
import { buildWhatsAppUrl, getWhatsAppMessages } from '../../utils/whatsapp';
import { WhatsAppIcon } from '../common/WhatsAppIcon';

export function WhatsAppFloatingButton() {
  const { t, locale } = useI18n();
  return (
    <a
      href={buildWhatsAppUrl(getWhatsAppMessages(locale).general)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.footer.whatsappAria}
      className="group fixed bottom-5 right-4 z-40 inline-flex items-center sm:bottom-7 sm:right-7"
    >
      <span className="pointer-events-none absolute right-full mr-3 hidden translate-x-2 whitespace-nowrap rounded-full bg-card px-4 py-2.5 text-[0.78rem] font-bold text-ink opacity-0 shadow-card transition duration-300 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 lg:block">
        {t.footer.writeWhatsApp}
      </span>
      <span className="relative flex size-14 items-center justify-center rounded-full bg-[#20c85a] text-white shadow-[0_16px_35px_-12px_rgba(4,29,59,0.55)] transition duration-300 group-hover:scale-105 group-hover:bg-[#25d366] group-active:scale-95 sm:size-[58px]">
        <span
          className="whatsapp-ping absolute inset-0 rounded-full bg-[#25d366]"
          aria-hidden="true"
        />
        <WhatsAppIcon className="relative size-7" />
      </span>
    </a>
  );
}
