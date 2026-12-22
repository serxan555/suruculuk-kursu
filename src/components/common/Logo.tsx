import { useI18n } from '../../i18n';
import { assetPath } from '../../utils/assetPath';
import { cn } from '../../utils/cn';

interface LogoProps {
  onDark?: boolean;
  className?: string;
  markClassName?: string;
  variant?: 'header' | 'footer';
}

/**
 * Rəsmi SS.555 loqosu.
 * Emblem şəffaf SVG kimi göstərilir; müasir brauzerlər SVG variantı seçir,
 * köhnə brauzerlər üçün 1x/2x PNG srcset fallback-i saxlanılır.
 * Ölçü və obyekt uyğunluğu `site-logo__img` CSS sinfində tənzimlənir.
 */
export function Logo({
  onDark = true,
  className,
  markClassName,
  variant = 'header',
}: LogoProps) {
  const { t } = useI18n();
  const emblemName = onDark ? 'ss555-emblem-light' : 'ss555-emblem';
  const svgSrc = assetPath(`/images/brand/${emblemName}.svg`);
  const pngSrc = assetPath(`/images/brand/${emblemName}.png`);
  const pngSrc2x = assetPath(`/images/brand/${emblemName}@2x.png`);

  return (
    <span
      className={cn(
        'site-logo inline-flex shrink-0 items-center gap-2.5 xl:gap-2.5 sm:gap-3.5',
        variant === 'footer' && 'site-logo--footer',
        className,
      )}
    >
      <picture className={cn('site-logo__mark', markClassName)}>
        <source srcSet={svgSrc} type="image/svg+xml" />
        <img
          className="site-logo__img"
          src={pngSrc}
          srcSet={`${pngSrc} 1x, ${pngSrc2x} 2x`}
          alt=""
          aria-hidden="true"
          draggable={false}
          decoding="async"
        />
      </picture>
      <span
        className={cn(
          'site-logo__divider h-9 w-px sm:h-10',
          onDark ? 'bg-white/25' : 'bg-line-strong',
        )}
        aria-hidden="true"
      />
      <span className="site-logo__text flex flex-col leading-none">
        <span
          className={cn(
            'site-logo__name font-display text-[1.42rem] font-extrabold tracking-[-0.045em] sm:text-[1.55rem]',
            onDark ? 'text-white' : 'text-ink',
          )}
        >
          SS.555
        </span>
        <span
          className={cn(
            'site-logo__tagline mt-1.5 whitespace-nowrap font-sans text-[0.53rem] font-extrabold uppercase tracking-[0.145em] sm:text-[0.59rem]',
            onDark ? 'text-white/75' : 'text-accent-ink',
          )}
        >
          {t.common.tagline}
        </span>
      </span>
    </span>
  );
}
