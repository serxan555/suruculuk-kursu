import { BadgeCheck, PlayCircle, Quote, Star, UserRound } from 'lucide-react';
import type { Testimonial } from '../../types';
import { assetPath } from '../../utils/assetPath';
import { cn } from '../../utils/cn';

interface TestimonialCardProps {
  testimonial?: Testimonial;
  placeholderIndex?: number;
}

export function TestimonialCard({ testimonial, placeholderIndex = 0 }: TestimonialCardProps) {
  if (!testimonial) {
    return (
      <article
        aria-label="Nümunə rəy kartı — real tələbə rəyi deyil"
        className="relative overflow-hidden rounded-[2rem] border border-navy-900/[0.07] bg-white p-7 text-navy-950 shadow-card sm:p-10"
      >
        <div
          className="pointer-events-none absolute -right-16 -top-16 size-48 rounded-full bg-neon-100/70 blur-2xl"
          aria-hidden="true"
        />
        <div className="relative flex items-center justify-between gap-4">
          <span className="eyebrow-chip border border-neon-600/15 bg-neon-50 text-navy-700">
            <span className="size-1.5 rounded-full bg-neon-600" aria-hidden="true" />
            Nümunə kart
          </span>
          <span className="font-display text-[0.78rem] font-extrabold tabular-nums text-muted">
            {String(placeholderIndex + 1).padStart(2, '0')} / 03
          </span>
        </div>

        <Quote className="relative mt-7 size-9 text-neon-500" strokeWidth={1.6} aria-hidden="true" />
        <h3 className="relative mt-4 max-w-[560px] font-display text-[1.55rem] font-extrabold leading-[1.2] tracking-[-0.035em] text-navy-950 sm:text-[1.9rem]">
          Tələbə rəyi burada görünəcək.
        </h3>
        <p className="relative mt-4 max-w-[620px] text-[0.95rem] leading-7 text-muted sm:text-[1rem]">
          Real məzun rəyləri toplandıqdan və təsdiqləndikdən sonra bu kartda tələbənin adı, kursu
          və təcrübəsi paylaşılacaq. Uydurma rəy və reytinq göstərilmir.
        </p>

        <div className="relative mt-8 flex items-center gap-3.5 border-t border-navy-900/[0.08] pt-6">
          <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-500 ring-1 ring-navy-900/[0.06]">
            <UserRound className="size-5" aria-hidden="true" />
          </span>
          <div>
            <p className="font-display text-[0.94rem] font-extrabold text-navy-950">Ad, soyad</p>
            <p className="mt-0.5 text-[0.8rem] text-muted">Kurs • Məzun</p>
          </div>
        </div>
      </article>
    );
  }

  const initials = testimonial.name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toLocaleUpperCase('az'))
    .join('');

  return (
    <article className="relative overflow-hidden rounded-[2rem] border border-navy-900/[0.07] bg-white p-7 text-navy-950 shadow-card sm:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        {testimonial.isVerified && (
          <span className="eyebrow-chip border border-neon-600/15 bg-neon-50 text-navy-700">
            <BadgeCheck className="size-3.5" aria-hidden="true" />
            Təsdiqlənmiş rəy
          </span>
        )}
        {typeof testimonial.rating === 'number' && (
          <div
            className="flex items-center gap-1 text-neon-600"
            role="img"
            aria-label={`Reytinq: 5 baldan ${testimonial.rating} bal`}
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

      <Quote className="mt-7 size-9 text-neon-500" strokeWidth={1.6} aria-hidden="true" />
      <blockquote className="mt-4 text-[1.05rem] leading-8 text-navy-900 sm:text-[1.15rem]">
        “{testimonial.quote}”
      </blockquote>

      <footer className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-navy-900/[0.08] pt-6">
        <div className="flex items-center gap-3.5">
          {testimonial.photoUrl ? (
            <img
              src={assetPath(testimonial.photoUrl)}
              alt={`${testimonial.name} — tələbə`}
              loading="lazy"
              decoding="async"
              className="size-12 rounded-full object-cover ring-2 ring-neon-500/50"
            />
          ) : (
            <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-navy-900 font-display text-sm font-extrabold text-white">
              {initials || 'SS'}
            </span>
          )}
          <div>
            <p className="font-display text-[0.94rem] font-extrabold text-navy-950">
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
            className="inline-flex items-center gap-2 rounded-full border border-navy-900/15 px-4 py-2.5 text-[0.8rem] font-extrabold text-navy-950 transition hover:border-navy-900/40 hover:bg-navy-50"
          >
            <PlayCircle className="size-4" aria-hidden="true" />
            Video rəyə bax
          </a>
        )}
      </footer>
    </article>
  );
}
