import { ArrowUpRight, HeartHandshake } from 'lucide-react';
import { partners } from '../../data/partners';
import { assetPath } from '../../utils/assetPath';
import { cn } from '../../utils/cn';
import { PageContainer } from '../common/PageContainer';
import { SectionTitle } from '../common/SectionTitle';

export function PartnersSection() {
  return (
    <section
      id="partnyorlar"
      className="relative scroll-mt-24 overflow-hidden bg-surface py-20 lg:py-24"
      aria-labelledby="partners-heading"
    >
      <div
        className="pointer-events-none absolute -left-28 top-10 size-80 rounded-full bg-neon-500/[0.08] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -right-20 size-96 rounded-full bg-navy-500/[0.08] blur-3xl"
        aria-hidden="true"
      />

      <PageContainer className="relative z-10">
        <SectionTitle
          id="partners-heading"
          eyebrow="Partnyorlar"
          title={
            <>
              Yolumuza dəstək olan{' '}
              <span className="text-navy-700">partnyorlar.</span>
            </>
          }
          description="SS.555 Sürücülük Dərslərinin partnyorları ilə tanış olun. Təşkilatın rəsmi saytına keçmək üçün onun kartına klikləyin."
          action={
            <span className="hidden items-center gap-2 rounded-full border border-navy-900/10 bg-white px-4 py-2.5 text-[0.78rem] font-bold text-navy-800 shadow-soft lg:inline-flex">
              <HeartHandshake className="size-4 text-navy-600" aria-hidden="true" />
              {partners.length} partnyor
            </span>
          }
        />

        <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:mt-12 lg:gap-5 xl:grid-cols-6">
          {partners.map((partner) => (
            <li key={partner.id} className="h-full">
              <a
                href={partner.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card-lift group flex h-full flex-col rounded-[1.5rem] border border-navy-900/[0.07] bg-white p-2 shadow-soft"
              >
                <div className="relative flex h-[96px] items-center justify-center overflow-hidden rounded-[1.1rem] border border-navy-900/[0.04] bg-gradient-to-br from-[#fbfdff] via-surface to-[#ebf2fa] px-3 sm:h-[108px] sm:px-4">
                  <span
                    className="pointer-events-none absolute -right-7 -top-9 size-24 rounded-full bg-neon-300/25 blur-2xl transition duration-500 group-hover:scale-125"
                    aria-hidden="true"
                  />
                  <img
                    src={assetPath(partner.logo)}
                    alt=""
                    width={partner.logoWidth}
                    height={partner.logoHeight}
                    loading="lazy"
                    decoding="async"
                    className={cn(
                      'relative z-10 object-contain transition duration-500 ease-out group-hover:scale-[1.045] group-focus-visible:scale-[1.045]',
                      partner.logoClassName,
                    )}
                  />
                </div>

                <div className="flex flex-1 flex-col px-2 pb-1.5 pt-3.5 sm:px-3 sm:pb-2 sm:pt-4">
                  <h3 className="break-words font-display text-[0.86rem] font-extrabold leading-snug tracking-[-0.02em] text-navy-950 sm:text-[0.94rem]">
                    {partner.name}
                  </h3>
                  <span className="sr-only"> — rəsmi sayt, yeni pəncərədə açılır</span>
                  <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                    <p className="min-w-0 break-words text-[0.68rem] font-bold leading-5 tracking-[0.015em] text-muted sm:text-[0.72rem]">
                      {partner.domain}
                    </p>
                    <span
                      className="flex size-7 shrink-0 items-center justify-center rounded-full bg-navy-50 text-navy-800 transition duration-300 group-hover:bg-neon-500 group-hover:text-navy-950 group-focus-visible:bg-neon-500 group-focus-visible:text-navy-950 sm:size-8"
                      aria-hidden="true"
                    >
                      <ArrowUpRight
                        className="size-4 transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                        strokeWidth={2.2}
                      />
                    </span>
                  </div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </PageContainer>
    </section>
  );
}
