import { Play } from 'lucide-react';

interface VideoPlaceholderCardProps {
  number: string;
  tone: 'navy' | 'green' | 'sky';
}

const toneClasses: Record<VideoPlaceholderCardProps['tone'], string> = {
  navy: 'from-navy-950 via-navy-900 to-navy-800',
  green: 'from-navy-950 via-navy-900 to-[#17453f]',
  sky: 'from-navy-950 via-navy-900 to-[#17466d]',
};

/** Video rəy üçün interaktiv olmayan, açıq şəkildə "hazırlanır" işarəli yer tutucu. */
export function VideoPlaceholderCard({ number, tone }: VideoPlaceholderCardProps) {
  return (
    <article className="overflow-hidden rounded-[1.75rem] border border-navy-900/[0.07] bg-white shadow-soft">
      <div
        data-surface="dark"
        className={`relative aspect-video overflow-hidden bg-gradient-to-br ${toneClasses[tone]}`}
      >
        <div className="dot-grid-light pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-12 -top-12 size-44 rounded-full border border-white/10"
          aria-hidden="true"
        />
        <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-white/[0.07] px-3 py-1.5 text-[0.62rem] font-extrabold uppercase tracking-[0.14em] text-white/75 backdrop-blur-sm">
          Video rəy
        </span>
        <span className="absolute right-5 top-5 font-display text-[0.78rem] font-extrabold text-white/60">
          {number}
        </span>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span
            className="flex size-14 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-white/75"
            aria-hidden="true"
          >
            <Play className="size-5 translate-x-[1px]" />
          </span>
          <p className="mt-4 font-display text-[1.05rem] font-extrabold text-white">
            Video hazırlanır
          </p>
          <p className="mt-1.5 text-[0.76rem] text-white/65">Real tələbə təcrübəsi əlavə olunacaq</p>
        </div>
      </div>
      <div className="p-5 sm:p-6">
        <h3 className="font-display text-[1.05rem] font-extrabold tracking-[-0.02em] text-navy-950">
          Tələbə video təcrübəsi
        </h3>
        <p className="mt-2 text-[0.85rem] leading-6 text-muted">
          Video rəylər yalnız məzunun razılığı ilə yerləşdiriləcək. Hazırda bu bölmə nümunə
          yer tutucusudur.
        </p>
      </div>
    </article>
  );
}
