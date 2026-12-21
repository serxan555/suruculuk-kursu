import { cn } from '../../utils/cn';

interface LogoProps {
  onDark?: boolean;
  className?: string;
  markClassName?: string;
}

/** Müvəqqəti brend işarəsi: xüsusi sükan SVG-si + SS.555 mətn bloku. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={cn('shrink-0', className)}
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="32" cy="33" r="24.5" stroke="currentColor" strokeWidth="4.5" />
      <circle cx="32" cy="33" r="8" stroke="currentColor" strokeWidth="4.5" />
      <path
        d="M11.5 27.2 25 31.2M52.5 27.2 39 31.2M32 41v14.5"
        stroke="currentColor"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <circle cx="49.5" cy="14.5" r="5.2" fill="#63E600" stroke="#041D3B" strokeWidth="2" />
    </svg>
  );
}

export function Logo({ onDark = true, className, markClassName }: LogoProps) {
  return (
    <span className={cn('inline-flex shrink-0 items-center gap-2.5 sm:gap-3.5', className)}>
      <LogoMark
        className={cn(
          'size-10 sm:size-11',
          onDark ? 'text-white' : 'text-navy-950',
          markClassName,
        )}
      />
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
