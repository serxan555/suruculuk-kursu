import { InstagramIcon } from '../common/InstagramIcon';
import { PageContainer } from '../common/PageContainer';
import { SecondaryButton } from '../common/SecondaryButton';
import { SectionTitle } from '../common/SectionTitle';
import { galleryFallback } from '../../data/instagram';
import { useInstagramFeed } from '../../hooks/useInstagramFeed';
import { useI18n } from '../../i18n';
import { siteConfig } from '../../config/site';
import { assetPath } from '../../utils/assetPath';

export function InstagramGallery() {
  const { status, posts } = useInstagramFeed();
  const { t, locale } = useI18n();
  const hasRealFeed = status === 'ready' && posts.length > 0;
  const profileUrl = siteConfig.contact.instagramUrl || (hasRealFeed ? posts[0].permalink : '');

  const action = profileUrl ? (
    <SecondaryButton
      href={profileUrl}
      target="_blank"
      rel="noopener noreferrer"
      icon={<InstagramIcon className="size-[17px]" />}
    >
      {t.instagram.follow}
    </SecondaryButton>
  ) : (
    <span className="inline-flex items-center gap-2 rounded-full border border-line bg-tint px-4 py-2.5 text-[0.78rem] font-bold text-muted">
      <InstagramIcon className="size-4" />
      {t.instagram.soon}
    </span>
  );

  return (
    <section className="bg-card py-20 lg:py-28" aria-labelledby="instagram-heading">
      <PageContainer>
        <SectionTitle
          id="instagram-heading"
          eyebrow={t.instagram.eyebrow}
          title={
            <>
              {t.instagram.titleBefore}
              <span className="text-accent-ink">{t.instagram.titleAccent}</span>
            </>
          }
          description={
            hasRealFeed
              ? t.instagram.descFeed
              : status === 'error'
                ? t.instagram.descError
                : t.instagram.descFallback
          }
          action={action}
        />

        <div
          className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4"
          aria-busy={status === 'loading'}
        >
          {hasRealFeed
            ? posts.map((post) => (
                <a
                  key={post.id}
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t.instagram.postAriaPrefix}${post.caption.slice(0, 80) || t.instagram.postDefault}`}
                  className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-tint-strong"
                >
                  <img
                    src={post.thumbnailUrl || post.mediaUrl}
                    alt={post.caption.slice(0, 140) || t.instagram.postAltDefault}
                    loading="lazy"
                    decoding="async"
                    className="size-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/10 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute right-3 top-3 flex size-8 items-center justify-center rounded-full bg-white/90 text-navy-950 shadow-soft">
                    <InstagramIcon className="size-4" />
                  </span>
                  {post.caption && (
                    <p className="absolute inset-x-0 bottom-0 line-clamp-3 p-3 text-[0.72rem] font-semibold leading-5 text-white sm:p-4 sm:text-[0.78rem]">
                      {post.caption}
                    </p>
                  )}
                </a>
              ))
            : galleryFallback[locale].map((item) => (
                <figure
                  key={item.id}
                  className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-tint-strong"
                >
                  <img
                    src={assetPath(item.image)}
                    alt={item.alt}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: item.position ?? 'center' }}
                    className="size-full object-cover transition duration-700 ease-out group-hover:scale-[1.06]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-navy-950/85 via-navy-950/5 to-transparent"
                    aria-hidden="true"
                  />
                  <span className="absolute left-2.5 top-2.5 rounded-full bg-navy-950/60 px-2 py-1 text-[0.52rem] font-extrabold uppercase tracking-[0.1em] text-white/85 backdrop-blur-sm sm:left-3 sm:top-3 sm:px-2.5 sm:text-[0.58rem]">
                    {t.instagram.sample}
                  </span>
                  <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3 text-white sm:p-4">
                    <span className="font-display text-[0.86rem] font-bold leading-tight tracking-[-0.015em] sm:text-[0.95rem]">
                      {item.caption}
                    </span>
                    <InstagramIcon className="mb-0.5 hidden size-4 shrink-0 text-amber-500 sm:block" />
                  </figcaption>
                </figure>
              ))}
        </div>

        {!hasRealFeed && (
          <p className="mt-5 text-[0.76rem] leading-6 text-muted">
            {t.instagram.notice}
          </p>
        )}
      </PageContainer>
    </section>
  );
}
