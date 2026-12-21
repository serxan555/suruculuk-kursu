import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

interface SectionTitleProps {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
  action?: ReactNode;
  id?: string;
}

export function SectionTitle({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'light',
  className,
  action,
  id,
}: SectionTitleProps) {
  const isDark = tone === 'dark';
  const centered = align === 'center';

  return (
    <div
      className={cn(
        'flex flex-col gap-6',
        !centered && action ? 'lg:flex-row lg:items-end lg:justify-between' : '',
        className,
      )}
    >
      <div className={cn('max-w-[780px]', centered && 'mx-auto text-center')}>
        {eyebrow && (
          <p
            className={cn(
              'mb-4 inline-flex items-center gap-2.5 text-[0.72rem] font-extrabold uppercase tracking-[0.16em]',
              isDark ? 'text-neon-300' : 'text-navy-700',
            )}
          >
            <span
              className={cn(
                'h-2 w-2 rounded-full',
                isDark ? 'bg-neon-400' : 'bg-neon-500',
              )}
              aria-hidden="true"
            />
            {eyebrow}
          </p>
        )}
        <h2
          id={id}
          className={cn(
            'font-display text-[clamp(2rem,3.9vw,3.35rem)] font-extrabold leading-[1.08] tracking-[-0.035em]',
            isDark ? 'text-white' : 'text-navy-950',
          )}
        >
          {title}
        </h2>
        {description && (
          <p
            className={cn(
              'mt-5 max-w-[680px] text-[1.02rem] leading-7 sm:text-[1.075rem] sm:leading-8',
              centered && 'mx-auto',
              isDark ? 'text-navy-100/85' : 'text-muted',
            )}
          >
            {description}
          </p>
        )}
      </div>
      {action && (
        <div className={cn('flex shrink-0', centered ? 'justify-center' : 'lg:pb-1')}>
          {action}
        </div>
      )}
    </div>
  );
}
