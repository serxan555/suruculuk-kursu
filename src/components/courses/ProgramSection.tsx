import { ArrowRight, Check, Clock3 } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Program } from '../../types';
import { useI18n } from '../../i18n';
import { assetPath } from '../../utils/assetPath';
import { cn } from '../../utils/cn';
import { PrimaryButton } from '../common/PrimaryButton';

interface ProgramSectionProps {
  program: Program;
  reversed?: boolean;
}

export function ProgramSection({ program, reversed = false }: ProgramSectionProps) {
  const { t, path } = useI18n();
  return (
    <article
      id={program.id}
      aria-labelledby={`${program.id}-heading`}
      className="scroll-mt-28"
    >
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16 xl:gap-20">
        <div className={cn('relative', reversed && 'lg:order-2')}>
          <div
            className={cn(
              'pointer-events-none absolute size-36 rounded-full border-[18px] border-amber-500/25',
              reversed ? '-right-3 -top-5' : '-left-3 -top-5',
            )}
            aria-hidden="true"
          />
          <div className="relative overflow-hidden rounded-[2rem] bg-tint-strong shadow-card">
            <img
              src={assetPath(program.image)}
              alt={program.imageAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-navy-950/65 via-navy-950/5 to-transparent"
              aria-hidden="true"
            />
            <span className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/95 px-3.5 py-2 text-[0.66rem] font-extrabold uppercase tracking-[0.14em] text-navy-950 shadow-soft backdrop-blur-sm">
              <span className="size-1.5 rounded-full bg-neon-500" aria-hidden="true" />
              {t.programSection.stagePrefix} {program.number}
            </span>
            <span className="absolute bottom-5 left-5 rounded-full bg-navy-950/55 px-3 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.12em] text-white/85 backdrop-blur-sm">
              {t.programSection.illustrative}
            </span>
          </div>
        </div>

        <div className={cn(reversed && 'lg:order-1')}>
          <p className="flex items-center gap-2.5 text-[0.69rem] font-extrabold uppercase tracking-[0.16em] text-accent-ink">
            <span className="h-px w-7 bg-amber-500" aria-hidden="true" />
            {t.programSection.stagePrefix} {program.number}
          </p>
          <h2
            id={`${program.id}-heading`}
            className="mt-3 font-display text-[clamp(2rem,3.6vw,2.9rem)] font-extrabold leading-[1.08] tracking-[-0.038em] text-ink"
          >
            {program.label}
          </h2>
          <p className="mt-2.5 font-display text-[1.1rem] font-bold tracking-[-0.02em] text-accent-ink sm:text-[1.2rem]">
            {program.heading}
          </p>
          <p className="mt-4 text-[0.96rem] leading-7 text-muted sm:text-[1rem] sm:leading-8">
            {program.description}
          </p>

          <ul className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
            {program.topics.map((topic) => (
              <li key={topic.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full bg-neon-500 text-navy-950">
                  <Check className="size-3" strokeWidth={2.8} aria-hidden="true" />
                </span>
                <div>
                  <h3 className="font-display text-[0.92rem] font-extrabold leading-snug tracking-[-0.015em] text-ink">
                    {topic.title}
                  </h3>
                  <p className="mt-1 text-[0.8rem] leading-5 text-muted">{topic.description}</p>
                </div>
              </li>
            ))}
          </ul>

          <dl className="mt-7 grid gap-2.5 rounded-2xl border border-line bg-surface p-3 sm:grid-cols-3">
            {program.facts.map((fact) => (
              <div key={fact.label} className="rounded-xl bg-card px-3.5 py-3">
                <dt className="text-[0.6rem] font-extrabold uppercase tracking-[0.13em] text-muted">
                  {fact.label}
                </dt>
                <dd
                  className={cn(
                    'mt-1.5 flex items-start gap-1.5 text-[0.78rem] font-bold leading-5',
                    fact.pending ? 'text-muted' : 'text-ink',
                  )}
                >
                  {fact.pending && (
                    <Clock3 className="mt-0.5 size-3.5 shrink-0" aria-hidden="true" />
                  )}
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <PrimaryButton to={`${path.contact}?kurs=${program.courseValue}#qeydiyyat`}>
              {t.programSection.interested}
            </PrimaryButton>
            <Link
              to={path.instructors}
              className="group inline-flex items-center gap-2 rounded-sm text-[0.86rem] font-extrabold text-ink-soft"
            >
              <span className="link-underline">{t.programSection.meetInstructors}</span>
              <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
