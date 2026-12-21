import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { useEffect, useState, type KeyboardEvent } from 'react';
import { testimonials } from '../../data/testimonials';
import { cn } from '../../utils/cn';
import { TestimonialCard } from './TestimonialCard';

interface TestimonialCarouselProps {
  tone?: 'light' | 'dark';
}

const PLACEHOLDER_COUNT = 3;

export function TestimonialCarousel({ tone = 'light' }: TestimonialCarouselProps) {
  const count = testimonials.length > 0 ? testimonials.length : PLACEHOLDER_COUNT;
  const [current, setCurrent] = useState(0);
  const safeIndex = Math.min(current, count - 1);
  const isDark = tone === 'dark';

  useEffect(() => {
    if (current >= count) setCurrent(0);
  }, [count, current]);

  const goPrev = () => setCurrent((safeIndex - 1 + count) % count);
  const goNext = () => setCurrent((safeIndex + 1) % count);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      goPrev();
    } else if (event.key === 'ArrowRight') {
      event.preventDefault();
      goNext();
    }
  };

  const ratedTestimonials = testimonials.filter(
    (item): item is typeof item & { rating: number } => typeof item.rating === 'number',
  );
  const averageRating =
    ratedTestimonials.length > 0
      ? ratedTestimonials.reduce((sum, item) => sum + item.rating, 0) / ratedTestimonials.length
      : null;

  return (
    <div
      role="region"
      aria-roledescription="karusel"
      aria-label="Tələbə rəyləri"
      onKeyDown={handleKeyDown}
    >
      {averageRating !== null && (
        <div
          className={cn(
            'mb-6 flex flex-wrap items-center justify-center gap-2.5 text-[0.86rem] font-semibold',
            isDark ? 'text-white/75' : 'text-muted',
          )}
        >
          <span className="flex items-center gap-0.5 text-neon-500" aria-hidden="true">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star
                key={index}
                className={cn('size-4', index + 0.5 <= averageRating ? 'fill-current' : 'opacity-25')}
              />
            ))}
          </span>
          <span>
            Orta reytinq {averageRating.toFixed(1)} / 5 · {ratedTestimonials.length} rəy
          </span>
        </div>
      )}

      <div aria-live="polite" className="mx-auto max-w-[920px]">
        <div key={safeIndex} className="page-enter">
          {testimonials.length > 0 ? (
            <TestimonialCard testimonial={testimonials[safeIndex]} />
          ) : (
            <TestimonialCard placeholderIndex={safeIndex} />
          )}
        </div>
      </div>

      <div className="mt-7 flex items-center justify-center gap-4 sm:gap-5">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Əvvəlki rəy"
          className={cn(
            'inline-flex size-11 items-center justify-center rounded-full border transition duration-300',
            isDark
              ? 'border-white/20 text-white hover:border-neon-400 hover:bg-neon-500 hover:text-navy-950'
              : 'border-navy-900/15 bg-white text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-white',
          )}
        >
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>

        <div className="flex items-center gap-1.5">
          {Array.from({ length: count }).map((_, index) => {
            const active = index === safeIndex;
            return (
              <button
                key={index}
                type="button"
                onClick={() => setCurrent(index)}
                aria-label={`${index + 1}-ci rəyə keç`}
                aria-current={active ? 'true' : undefined}
                className="flex h-8 items-center px-1"
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    'block h-2 rounded-full transition-all duration-300',
                    active ? 'w-7' : 'w-2',
                    active
                      ? isDark
                        ? 'bg-neon-400'
                        : 'bg-navy-900'
                      : isDark
                        ? 'bg-white/25 hover:bg-white/50'
                        : 'bg-navy-900/20 hover:bg-navy-900/40',
                  )}
                />
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Növbəti rəy"
          className={cn(
            'inline-flex size-11 items-center justify-center rounded-full border transition duration-300',
            isDark
              ? 'border-white/20 text-white hover:border-neon-400 hover:bg-neon-500 hover:text-navy-950'
              : 'border-navy-900/15 bg-white text-navy-950 hover:border-navy-950 hover:bg-navy-950 hover:text-white',
          )}
        >
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
