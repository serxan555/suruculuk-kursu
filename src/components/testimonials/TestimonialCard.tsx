import { BadgeCheck, PlayCircle, Quote, Star, UserRound } from 'lucide-react';
import type { Testimonial } from '../../types';
import { formatMessage, useI18n } from '../../i18n';
import { assetPath } from '../../utils/assetPath';
import { cn } from '../../utils/cn';
import { DecodeText } from '../common/DecodeText';

interface TestimonialCardProps {
  testimonial?: Testimonial;
  placeholderIndex?: number;
}

export function TestimonialCard({ testimonial, placeholderIndex = 0 }: TestimonialCardProps) {
  const { t, locale } = useI18n();
  if (!testimonial) {
    return (
      <article
        aria-label={t.testimonialCard.placeholderAria}
        className="relative overflow-hidden rounded-[2rem] border border-line bg-card p-7 text-ink shadow-card sm:p-10"
      >
        <div
          className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-amber-soft-strong/70 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-between gap-4">
          <span className="eyebrow-chip border border-amber-600/15 bg-amber-soft text-accent-ink">
            <span className="size-1.5 rounded-full bg-neon-600" aria-hidden="true" />
            {t.testimonialCard.sample}
          </span>
          <span className="font-display text-[0.78rem] font-extrabold tabular-nums text-muted">
            {String(placeholderIndex + 1).padStart(2, '0')} / 03
          </span>
        </div>

        <Quote className="relative mt-7 size-9 text-amber-500" strokeWidth={1.6} aria-hidden="true" />
        <h3 className="relative mt-4 max-w-[560px] font-display text-[1.55rem] font-extrabold leading-[1.2] tracking-[-0.035em] text-ink sm:text-[1.9rem]">
          {t.testimonialCard.heading}
        </h3>
        <p className="relative mt-4 max-w-[620px] text-[0.95rem] leading-7 text-muted sm:text-[1rem]">
          {t.testimonialCard.text}
        </p>

        <div className="relative mt-8 flex items-center gap-3.5 border-t border-line pt-6">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-tint text-subtle ring-1 ring-line">
            <UserRound className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-[0.94rem] font-extrabold text-ink">{t.testimonialCard.name}</p>
            <p className="mt-0.5 text-[0.8rem] text-muted">{t.testimonialCard.meta}</p>
          </div>
        </div>
      </article>
    );
  }

  const initials = testimonial.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase(locale))
    .join('');

  return (
    <article className="relative overflow-hidden rounded-[2rem] border border-line bg-card p-7 text-ink shadow-card sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {testimonial.isVerified && (
          <span className="eyebrow-chip border border-amber-600/15 bg-amber-soft text-accent-ink">
            <BadgeCheck className="size-3.5" aria-hidden="true" />
            {t.testimonialCard.verified}
          </span>
        )}
        {typeof testimonial.rating === 'number' && (
          <div
            className="flex items-center gap-1 text-amber-500"
            role="img"
            aria-label={formatMessage(t.testimonialCard.ratingAria, { rating: testimonial.rating })}
          >
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={cn(
                  'size-4',
                  index < (testimonial.rating ?? 0) ? 'fill-current' : 'opacity-25',
                )}
                aria-hidden="true"
              />
            ))}
          </div>
        )}
      </div>

      <Quote className="mt-7 size-9 text-amber-500" strokeWidth={1.6} aria-hidden="true" />
      <blockquote className="mt-4 text-[1.05rem] leading-8 text-ink-soft sm:text-[1.15rem]">
        “{testimonial.quote}”
      </blockquote>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
        <div className="flex items-center gap-3.5">
          {testimonial.photoUrl ? (
            <img
              src={assetPath(testimonial.photoUrl)}
              alt={`${testimonial.name} — ${t.testimonialCard.studentAltSuffix}`}
              loading="lazy"
              decoding="async"
              className="size-12 rounded-full object-cover ring-2 ring-amber-500/50"
            />
          ) : (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-ink font-display text-sm font-extrabold text-on-ink">
              {initials || 'SS'}
            </span>
          )}
          <div>
            <p className="font-display text-[0.94rem] font-extrabold text-ink">
              {testimonial.name}
            </p>
            <p className="mt-0.5 text-[0.8rem] text-muted">{testimonial.course}</p>
          </div>
        </div>
        {testimonial.videoUrl && (
          <a
            href={testimonial.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-line-strong px-4 py-2.5 text-[0.8rem] font-extrabold text-ink transition hover:border-line-strong hover:bg-tint"
          >
            <PlayCircle className="size-4" aria-hidden="true" />
            <DecodeText text={t.testimonialCard.video} />
          </a>
        )}
      </footer>
    </article>
  );
}
