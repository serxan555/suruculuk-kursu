import { CircleCheck, ClipboardList, ListChecks, Play, Timer } from 'lucide-react';
import { formatExamTime } from '../../utils/exam';
import { PrimaryButton } from '../common/PrimaryButton';

interface ExamStartCardProps {
  questionCount: number;
  durationSeconds: number;
  onStart: () => void;
}

export function ExamStartCard({
  questionCount,
  durationSeconds,
  onStart,
}: ExamStartCardProps) {
  const facts = [
    { icon: ListChecks, value: String(questionCount), label: 'Nümunə sual' },
    { icon: CircleCheck, value: '4', label: 'Cavab variantı' },
    { icon: Timer, value: formatExamTime(durationSeconds), label: 'Vaxt limiti' },
    { icon: ClipboardList, value: '1', label: 'Doğru cavab' },
  ];

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-navy-900/[0.07] bg-white p-6 shadow-card sm:p-8 lg:p-10">
      <div
        className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-neon-100/70 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-navy-950 text-neon-400">
            <ClipboardList className="size-6" strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className="eyebrow-chip border border-neon-600/15 bg-neon-50 text-navy-700">
            <span className="size-1.5 rounded-full bg-neon-600" aria-hidden="true" />
            Nümunə test
          </span>
        </div>

        <h2 className="mt-6 font-display text-[clamp(1.9rem,3.5vw,2.7rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-navy-950">
          Nümunə testə hazırsan?
        </h2>
        <p className="mt-4 max-w-[560px] text-[0.97rem] leading-7 text-muted sm:text-[1.02rem] sm:leading-8">
          Yol hərəkəti qaydaları üzrə {questionCount} nümunə sualı cavablandır. Hər sualda dörd
          variantdan yalnız biri doğrudur. Sonda nəticəni, səhv cavablarını və izahları görəcəksən.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {facts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.label}
                className="rounded-2xl border border-navy-900/[0.06] bg-surface p-4"
              >
                <Icon className="size-[18px] text-navy-700" strokeWidth={1.9} aria-hidden="true" />
                <p className="mt-3 font-display text-[1.7rem] font-extrabold leading-none tracking-[-0.04em] text-navy-950">
                  {fact.value}
                </p>
                <p className="mt-1.5 text-[0.74rem] font-semibold leading-5 text-muted">
                  {fact.label}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
          <PrimaryButton
            onClick={onStart}
            size="lg"
            icon={<Play className="size-[18px] fill-current" aria-hidden="true" />}
            iconAfter={false}
            className="shrink-0"
          >
            Testə başla
          </PrimaryButton>
          <p className="max-w-[330px] text-[0.8rem] leading-6 text-muted">
            Test başlayan kimi geri sayım avtomatik işləyəcək. Suallar arasında keçid etmək və
            cavabı dəyişmək mümkündür.
          </p>
        </div>

        <div className="mt-7 flex items-start gap-3 rounded-2xl border border-navy-900/[0.07] bg-surface p-4">
          <CircleCheck className="mt-0.5 size-4 shrink-0 text-navy-700" aria-hidden="true" />
          <p className="text-[0.82rem] leading-6 text-muted">
            <strong className="font-bold text-navy-900">Diqqət:</strong> Bu, rəsmi imtahan deyil.
            Suallar yalnız özünüyoxlama üçün nümunə xarakteri daşıyır.
          </p>
        </div>
      </div>
    </div>
  );
}
