import { ArrowRight } from 'lucide-react';
import type { MouseEventHandler, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { cn } from '../../utils/cn';
import { DecodeText } from './DecodeText';

interface PrimaryButtonProps {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: MouseEventHandler<HTMLButtonElement>;
  type?: 'button' | 'submit';
  className?: string;
  icon?: ReactNode;
  iconAfter?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
  size?: 'md' | 'lg';
  target?: string;
  rel?: string;
  'aria-label'?: string;
  'aria-controls'?: string;
  'aria-expanded'?: boolean;
}

export function PrimaryButton({
  children,
  to,
  href,
  onClick,
  type = 'button',
  className,
  icon,
  iconAfter = true,
  fullWidth = false,
  disabled = false,
  size = 'md',
  target,
  rel,
  ...ariaProps
}: PrimaryButtonProps) {
  const classes = cn(
    'group inline-flex items-center justify-center gap-2.5 rounded-full bg-amber-500 text-center font-display font-extrabold leading-none text-navy-950 shadow-[0_16px_34px_-18px_rgba(233,154,69,0.75)] transition duration-300 hover:bg-amber-400 hover:shadow-glow active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50',
    size === 'lg' ? 'min-h-[56px] px-7 py-4 text-[1rem]' : 'min-h-[50px] px-6 py-3.5 text-[0.92rem]',
    fullWidth && 'w-full',
    className,
  );
  const trailingIcon = iconAfter
    ? (icon ?? (
        <ArrowRight
          className="arrow-nudge size-[18px] shrink-0"
          strokeWidth={2.4}
          aria-hidden="true"
        />
      ))
    : null;
  const content = (
    <>
      {!iconAfter && icon}
      <span>{typeof children === 'string' ? <DecodeText text={children} /> : children}</span>
      {trailingIcon}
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
