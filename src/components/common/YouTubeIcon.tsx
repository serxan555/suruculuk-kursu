interface IconProps {
  className?: string;
}

/** YouTube işarəsi — xüsusi SVG. */
export function YouTubeIcon({ className }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <path d="M23.5 6.2a3 3 0 0 0-2.12-2.12C19.48 3.6 12 3.6 12 3.6s-7.48 0-9.38.48A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.12 2.12c1.9.48 9.38.48 9.38.48s7.48 0 9.38-.48A3 3 0 0 0 23.5 17.8 31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.6V8.4L15.84 12 9.6 15.6Z" />
    </svg>
  );
}
