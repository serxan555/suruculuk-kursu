import { ArrowUpRight, MapPin } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { useI18n } from '../../i18n';
import { DecodeText } from '../common/DecodeText';

/**
 * Google Maps embed URL-si varsa, xəritəni göstərir.
 * Əks halda dekorativ xəritə kartı bütövlükdə Google Maps linkinə yönləndirir.
 */
export function MapPlaceholder() {
  const { mapEmbedUrl, addressOverride, mapUrl } = siteConfig.contact;
  const { t } = useI18n();
  const address = addressOverride || t.contact.address;

  if (mapEmbedUrl) {
    return (
      <div className="overflow-hidden rounded-[1.75rem] border border-line bg-tint shadow-soft">
        <iframe
          src={mapEmbedUrl}
          title={t.contact.mapTitle}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="aspect-[16/10] w-full border-0"
        />
      </div>
    );
  }

  return (
    <a
      href={mapUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block min-h-[250px] overflow-hidden rounded-[1.75rem] border border-line bg-map-bg shadow-soft transition duration-300 hover:border-line-strong hover:shadow-card"
    >
      <svg
        viewBox="0 0 640 360"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 size-full"
        aria-hidden="true"
        focusable="false"
      >
        <rect width="640" height="360" fill="var(--color-map-bg)" />
        <path d="M-20 302 C115 250 200 302 322 242 S510 156 680 76" stroke="var(--color-map-road)" strokeWidth="38" fill="none" />
        <path d="M-20 302 C115 250 200 302 322 242 S510 156 680 76" stroke="var(--color-map-road-line)" strokeWidth="2" strokeDasharray="9 11" fill="none" />
        <path d="M110 -30 C158 95 154 232 236 400" stroke="var(--color-map-road)" strokeWidth="24" fill="none" />
        <path d="M477 -20 C446 112 482 228 436 380" stroke="var(--color-map-road)" strokeWidth="20" fill="none" />
        <path d="M340 -20 C348 70 358 110 400 175" stroke="var(--color-map-road)" strokeWidth="16" fill="none" />
        <rect x="24" y="34" width="112" height="92" rx="16" fill="var(--color-map-building-a)" />
        <rect x="188" y="42" width="104" height="76" rx="14" fill="var(--color-map-building-b)" />
        <rect x="518" y="202" width="118" height="108" rx="16" fill="var(--color-map-building-a)" />
        <rect x="34" y="188" width="86" height="72" rx="14" fill="var(--color-map-building-b)" />
        <rect x="282" y="290" width="132" height="78" rx="16" fill="var(--color-map-building-b)" />
        <rect x="500" y="52" width="100" height="86" rx="14" fill="var(--color-map-building-b)" />
        <circle cx="380" cy="222" r="52" fill="var(--color-map-area)" opacity="0.76" />
        <path d="M292 332 C350 304 370 288 388 240 C400 208 420 180 438 154" stroke="var(--color-map-route)" strokeWidth="3" strokeDasharray="7 9" fill="none" />
        <circle cx="292" cy="332" r="7" fill="#62d600" stroke="#ffffff" strokeWidth="3" />
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-navy-950/[0.08]" aria-hidden="true" />
      <span className="absolute left-4 top-4 rounded-full border border-line bg-card/90 px-3 py-1.5 text-[0.61rem] font-extrabold uppercase tracking-[0.13em] text-accent-ink shadow-soft backdrop-blur-sm">
        Google Maps
      </span>
      <div className="absolute left-1/2 top-[44%] flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
        <span className="relative flex size-12 items-center justify-center rounded-full bg-amber-500 text-navy-950 shadow-glow ring-4 ring-card">
          <span
            className="absolute -inset-2 rounded-full border border-amber-500/35"
            aria-hidden="true"
          />
          <MapPin className="size-[22px]" strokeWidth={2.1} aria-hidden="true" />
        </span>
        <div className="mt-4 w-[240px] rounded-2xl border border-line bg-card/95 px-4 py-3 text-center shadow-card backdrop-blur-sm sm:w-[270px]">
          <p className="font-display text-[0.86rem] font-extrabold text-ink">
            {address || t.contact.addressFallback}
          </p>
          <span className="mt-2 inline-flex items-center gap-1.5 font-display text-[0.78rem] font-extrabold text-ink-soft">
            <DecodeText text={t.contact.mapOpen} />
            <ArrowUpRight
              className="size-3.5 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </span>
        </div>
      </div>
    </a>
  );
}
