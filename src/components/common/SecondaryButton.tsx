import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { DecodeText } from './DecodeText';

interface SecondaryButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit';
  variant?: 'outline' | 'light' | 'navy';
  className?: string;
  icon?: ReactNode;
  iconAfter?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  target?: string;
  rel?: string;
  'aria-label'?: string;
}

export function SecondaryButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'outline',
  className,
  icon,
  iconAfter = false,
  fullWidth = false,
  disabled = false,
  target,
  rel,
  ...ariaProps
}: SecondaryButtonProps) {
  const classes = cn(
    'group inline-flex min-h-[50px] items-center justify-center gap-2.5 rounded-full border px-6 py-3.5 text-center font-display text-[0.92rem] font-extrabold leading-none transition duration-300 active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    variant === 'outline' &&
      'border-line-strong bg-transparent text-ink hover:border-ink-soft hover:bg-tint',
    variant === 'light' &&
      'border-white/35 bg-white/[0.04] text-white hover:border-white/70 hover:bg-white/10',
    variant === 'navy' &&
      'border-navy-950 bg-navy-950 text-white hover:border-navy-800 hover:bg-navy-800',
    fullWidth && 'w-full',
    className,
  );
  const content = (
    <>
      {!iconAfter && icon}
      <span>{typeof children === 'string' ? <DecodeText text={children} /> : children}</span>
      {iconAfter && icon}
    </>
  );

  if (to) {
    return (
      <Link to={to} className={classes} {...ariaProps}>
        {content}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} target={target} rel={rel} {...ariaProps}>
        {content}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={classes}
      {...ariaProps}
    >
      {content}
    </button>
  );
}
