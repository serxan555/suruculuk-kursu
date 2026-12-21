import type { Benefit } from '../../types';

interface BenefitCardProps {
  benefit: Benefit;
}

export function BenefitCard({ benefit }: BenefitCardProps) {
  const Icon = benefit.icon;

  return (
    <article className="card-lift group relative flex items-center gap-4 rounded-2xl border border-navy-900/[0.065] bg-white p-4 shadow-soft sm:p-5">
      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-navy-50 text-navy-900 transition duration-300 group-hover:bg-neon-500 group-hover:text-navy-950">
        <Icon className="size-[24px]" strokeWidth={1.9} aria-hidden="true" />
      </div>
      <div className="min-w-0">
        <h3 className="font-display text-[0.98rem] font-extrabold leading-tight tracking-[-0.02em] text-navy-950 sm:text-[1.03rem]">
          {benefit.title}
        </h3>
        <p className="mt-1.5 text-[0.78rem] leading-[1.55] text-muted">{benefit.description}</p>
      </div>
    </article>
  );
}
