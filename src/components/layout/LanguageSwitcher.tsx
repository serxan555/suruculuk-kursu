import { Link, useLocation } from 'react-router-dom';
import { getLocaleFromPath, getLocaleSwitchPath, useI18n, type Locale } from '../../i18n';
import { cn } from '../../utils/cn';
import { DecodeText } from '../common/DecodeText';

const options: Array<{ locale: Locale; shortLabel: string; lang: string }> = [
  { locale: 'az', shortLabel: 'AZ', lang: 'az' },
  { locale: 'ru', shortLabel: 'RU', lang: 'ru' },
];

interface LanguageSwitcherProps {
  className?: string;
}

/**
 * AZ / RU dil dəyişdiricisi. Linklər cari səhifənin qarşı dildəki ünvanına
 * yönləndirir; axtarış parametrləri və anchor qorunur.
 */
export function LanguageSwitcher({ className }: LanguageSwitcherProps) {
  const { pathname, search, hash } = useLocation();
  const { t } = useI18n();
  const currentLocale = getLocaleFromPath(pathname);

  return (
    <div
      role="group"
      aria-label={t.common.languageLabel}
      className={cn(
        'inline-flex h-11 shrink-0 items-center gap-0.5 rounded-full border border-white/15 bg-white/[0.055] p-1',
        className,
      )}
    >
      {options.map((option) => {
        const active = option.locale === currentLocale;
        const nativeLabel =
          option.locale === 'az' ? t.common.languageAz : t.common.languageRu;
        return (
          <Link
            key={option.locale}
            to={getLocaleSwitchPath(pathname, search, hash, option.locale)}
            lang={option.lang}
            hrefLang={option.lang}
            aria-label={`${option.shortLabel} — ${nativeLabel}`}
            aria-current={active ? 'true' : undefined}
            title={nativeLabel}
            className={cn(
              'inline-flex h-9 min-w-9 items-center justify-center rounded-full px-2.5 font-display text-[0.68rem] font-extrabold uppercase tracking-[0.08em] transition-colors duration-200',
              active
                ? 'bg-amber-500 text-navy-950'
                : 'text-white/70 hover:bg-white/10 hover:text-white',
            )}
          >
            <DecodeText text={option.shortLabel} />
          </Link>
        );
      })}
    </div>
  );
}
