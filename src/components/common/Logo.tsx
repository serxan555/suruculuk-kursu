import { assetPath } from '../../utils/assetPath';
import { cn } from '../../utils/cn';

interface LogoProps {
  onDark?: boolean;
  className?: string;
  markClassName?: string;
}

/** Rəsmi SS.555 emblemi — ağ plitə üzərində, tünd header-də də oxunaqlı. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex size-12 shrink-0 items-center justify-center overflow-hidden rounded-[0.95rem] bg-white p-[5px] shadow-[0_6px_18px_-8px_rgba(0,0,0,0.55)] ring-1 ring-white/25 sm:size-[54px]',
        className,
      )}
      aria-hidden="true"
    >
      <img
        src={assetPath('/images/brand/ss555-emblem.webp')}
        alt=""
        width={480}
        height={430}
        draggable={false}
        decoding="async"
        className="size-full object-contain select-none"
      />
    </span>
  );
}

export function Logo({ onDark = true, className, markClassName }: LogoProps) {
  return (
    <span className={cn('inline-flex shrink-0 items-center gap-2.5 sm:gap-3.5', className)}>
      <LogoMark className={markClassName} />
      <span
        className={cn('h-9 w-px sm:h-10', onDark ? 'bg-white/25' : 'bg-navy-900/15')}
        aria-hidden="true"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            'font-display text-[1.42rem] font-extrabold tracking-[-0.045em] sm:text-[1.55rem]',
            onDark ? 'text-white' : 'text-navy-950',
          )}
        >
          SS.555
        </span>
        <span
          className={cn(
            'mt-1.5 whitespace-nowrap text-[0.53rem] font-extrabold uppercase tracking-[0.145em] sm:text-[0.59rem]',
            onDark ? 'text-white/75' : 'text-navy-700',
          )}
        >
          Sürücülük Dərsləri
        </span>
      </span>
    </span>
  );
}
