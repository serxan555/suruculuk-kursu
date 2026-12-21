import { CircleCheck, ClipboardList, ListChecks, Play, Timer } from 'lucide-react';
import { formatExamTime } from '../../utils/exam';
import { formatMessage, useI18n } from '../../i18n';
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
  const { t } = useI18n();
  const facts = [
    { icon: ListChecks, value: String(questionCount), label: t.examStart.factQuestions },
    { icon: CircleCheck, value: '4', label: t.examStart.factOptions },
    { icon: Timer, value: formatExamTime(durationSeconds), label: t.examStart.factTime },
    { icon: ClipboardList, value: '1', label: t.examStart.factCorrect },
  ];

  return (
    <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card p-6 shadow-card sm:p-8 lg:p-10">
      <div
        className="pointer-events-none absolute -right-16 -top-16 size-52 rounded-full bg-amber-soft-strong/70 blur-2xl"
        aria-hidden="true"
      />
      <div className="relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="flex size-12 items-center justify-center rounded-2xl bg-navy-950 text-amber-500">
            <ClipboardList className="size-6" strokeWidth={1.9} aria-hidden="true" />
          </span>
          <span className="eyebrow-chip border border-amber-600/15 bg-amber-soft text-accent-ink">
            <span className="size-1.5 rounded-full bg-neon-600" aria-hidden="true" />
            {t.examStart.chip}
          </span>
        </div>

        <h2 className="mt-6 font-display text-[clamp(1.9rem,3.5vw,2.7rem)] font-extrabold leading-[1.1] tracking-[-0.04em] text-ink">
          {t.examStart.heading}
        </h2>
        <p className="mt-4 max-w-[560px] text-[0.97rem] leading-7 text-muted sm:text-[1.02rem] sm:leading-8">
          {formatMessage(t.examStart.description, { count: questionCount })}
        </p>

        <div className="mt-7 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {facts.map((fact) => {
            const Icon = fact.icon;
            return (
              <div
                key={fact.label}
                className="rounded-2xl border border-line bg-surface p-4"
              >
                <Icon className="size-[18px] text-accent-ink" strokeWidth={1.9} aria-hidden="true" />
                <p className="mt-3 font-display text-[1.7rem] font-extrabold leading-none tracking-[-0.04em] text-ink">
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
            {t.examStart.start}
          </PrimaryButton>
          <p className="max-w-[330px] text-[0.8rem] leading-6 text-muted">
            {t.examStart.note}
          </p>
        </div>

        <div className="mt-7 flex items-start gap-3 rounded-2xl border border-line bg-surface p-4">
          <CircleCheck className="mt-0.5 size-4 shrink-0 text-accent-ink" aria-hidden="true" />
          <p className="text-[0.82rem] leading-6 text-muted">
            <strong className="font-bold text-ink-soft">{t.examStart.attention}</strong>{' '}
            {t.examStart.attentionText}
          </p>
        </div>
      </div>
    </div>
  );
}
