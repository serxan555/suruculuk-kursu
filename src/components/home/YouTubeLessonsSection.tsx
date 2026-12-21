import { ArrowUpRight, Play } from 'lucide-react';
import { siteConfig } from '../../config/site';
import { youtubeLessons } from '../../data/youtube';
import { useI18n } from '../../i18n';
import { assetPath } from '../../utils/assetPath';
import { DecodeText } from '../common/DecodeText';
import { PageContainer } from '../common/PageContainer';
import { SecondaryButton } from '../common/SecondaryButton';
import { SectionTitle } from '../common/SectionTitle';
import { YouTubeIcon } from '../common/YouTubeIcon';

/**
 * “Bizi YouTubedən izləyin” bölməsi.
 * 3 dərs SS.555-ın rəsmi YouTube kanalından götürülüb; hər kart videosuna,
 * “Ətraflı” düyməsi isə kanalın əsas səhifəsinə yönləndirir.
 */
export function YouTubeLessonsSection() {
  const channelUrl = siteConfig.contact.youtubeUrl;
  const { t, locale } = useI18n();

  return (
    <section
      id="youtube-dersleri"
      className="dot-grid relative scroll-mt-24 overflow-hidden bg-surface py-20 lg:py-28"
      aria-labelledby="youtube-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-surface via-surface/94 to-surface"
        aria-hidden="true"
      />
      <PageContainer className="relative z-10">
        <SectionTitle
          id="youtube-heading"
          eyebrow={t.youtube.eyebrow}
          title={
            <>
              {t.youtube.titleBefore}
              <span className="text-accent-ink">{t.youtube.titleAccent}</span>
            </>
          }
          description={t.youtube.description}
          action={
            <SecondaryButton
              href={channelUrl}
              target="_blank"
              rel="noopener noreferrer"
              icon={<ArrowUpRight className="size-4" strokeWidth={2.2} aria-hidden="true" />}
              iconAfter
              aria-label={t.youtube.moreAria}
            >
              {t.youtube.more}
            </SecondaryButton>
          }
        />

        <div className="mt-10 grid gap-5 md:grid-cols-3 lg:mt-12 lg:gap-6">
          {youtubeLessons[locale].map((lesson) => (
            <article key={lesson.id} className="group h-full">
              <a
                href={lesson.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-lift flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-line bg-card shadow-soft"
              >
                <div className="relative aspect-video overflow-hidden bg-navy-950">
                  <img
                    src={assetPath(lesson.thumbnail)}
                    alt={`${lesson.title} — ${t.youtube.ariaSuffix}`}
                    width={960}
                    height={540}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition duration-700 ease-out group-hover:scale-[1.045]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/55 via-navy-950/5 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full bg-white/95 px-3 py-1.5 text-[0.62rem] font-extrabold uppercase tracking-[0.12em] text-navy-950 shadow-soft backdrop-blur-sm">
                    <YouTubeIcon className="size-4 text-[#ff1f1f]" />
                    {t.youtube.badge}
                  </span>
                  <span
                    className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#ff1f1f] text-white shadow-[0_16px_36px_-12px_rgba(0,0,0,0.75)] transition duration-300 group-hover:scale-110 group-hover:bg-[#ff0000]"
                    aria-hidden="true"
                  >
                    <Play className="size-6 translate-x-0.5 fill-current" />
                  </span>
                  <span className="absolute bottom-4 right-4 rounded-full bg-navy-950/85 px-2.5 py-1 font-display text-[0.7rem] font-extrabold tabular-nums text-white backdrop-blur-sm">
                    {lesson.duration}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <p className="flex items-center gap-2 text-[0.64rem] font-extrabold uppercase tracking-[0.15em] text-subtle">
                    <span className="size-1.5 rounded-full bg-[#ff1f1f]" aria-hidden="true" />
                    {lesson.label}
                  </p>
                  <h3 className="mt-2.5 font-display text-[1.16rem] font-extrabold leading-[1.35] tracking-[-0.025em] text-ink sm:text-[1.24rem]">
                    {lesson.title}
                  </h3>
                  <p className="mt-2 text-[0.84rem] leading-6 text-muted">{lesson.topic}</p>
                  <span className="mt-6 inline-flex items-center gap-2 font-display text-[0.84rem] font-extrabold text-ink-soft lg:mt-auto lg:pt-6">
                    <DecodeText text={t.youtube.watch} />
                    <ArrowUpRight
                      className="size-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={2.2}
                      aria-hidden="true"
                    />
                  </span>
                </div>
              </a>
            </article>
          ))}
        </div>
      </PageContainer>
    </section>
  );
}
