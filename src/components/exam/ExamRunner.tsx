import { ArrowLeft, Check, ClipboardList, Timer } from 'lucide-react';
import type { ExamQuestion } from '../../types';
import { cn } from '../../utils/cn';
import { OPTION_LETTERS, formatExamTime } from '../../utils/exam';
import { PrimaryButton } from '../common/PrimaryButton';
import { SecondaryButton } from '../common/SecondaryButton';

interface ExamRunnerProps {
  question: ExamQuestion;
  questionIndex: number;
  total: number;
  selectedIndex: number | null;
  remainingSeconds: number;
  answeredCount: number;
  onSelect: (optionIndex: number) => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestFinish: () => void;
}

export function ExamRunner({
  question,
  questionIndex,
  total,
  selectedIndex,
  remainingSeconds,
  answeredCount,
  onSelect,
  onPrev,
  onNext,
  onRequestFinish,
}: ExamRunnerProps) {
  const isFirst = questionIndex === 0;
  const isLast = questionIndex === total - 1;
  const progress = ((questionIndex + 1) / total) * 100;
  const timeIsLow = remainingSeconds <= 60;
  const timeText = formatExamTime(remainingSeconds);

  return (
    <div className="rounded-[2rem] border border-navy-900/[0.07] bg-white p-5 shadow-card sm:p-8 lg:p-10">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 text-[0.69rem] font-extrabold uppercase tracking-[0.15em] text-navy-700">
          <ClipboardList className="size-4" strokeWidth={2} aria-hidden="true" />
          Nümunə imtahan
        </span>
        <span
          className={cn(
            'inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[0.82rem] font-extrabold tabular-nums transition-colors',
            timeIsLow ? 'bg-[#fff0ec] text-danger' : 'bg-navy-50 text-navy-950',
          )}
          aria-label={`Qalan vaxt: ${timeText}`}
        >
          <Timer className="size-4" strokeWidth={2} aria-hidden="true" />
          {timeText}
        </span>
      </div>

      <div className="mt-5 flex items-center justify-between gap-4">
        <p className="font-display text-[1.04rem] font-extrabold text-navy-950">
          Sual {questionIndex + 1}{' '}
          <span className="font-sans text-[0.8rem] font-semibold text-muted">/ {total}</span>
        </p>
        <p className="text-[0.76rem] font-semibold text-muted">
          Cavablandı: <span className="font-extrabold text-navy-900">{answeredCount}</span> / {total}
        </p>
      </div>

      <div
        role="progressbar"
        aria-label="Testin gedişatı"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={questionIndex + 1}
        aria-valuetext={`Sual ${questionIndex + 1} / ${total}`}
        className="mt-3 h-2.5 overflow-hidden rounded-full bg-navy-900/[0.08]"
      >
        <div
          className="h-full rounded-full bg-neon-500 transition-[width] duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="sr-only" aria-live="polite">
        Sual {questionIndex + 1} / {total}: {question.prompt}
      </p>

      <div className="mt-7">
        <span className="eyebrow-chip border border-navy-900/[0.08] bg-surface text-navy-700">
          {question.category}
        </span>
        <h2
          id="exam-question-heading"
          tabIndex={-1}
          className="mt-4 font-display text-[1.3rem] font-extrabold leading-[1.3] tracking-[-0.025em] text-navy-950 outline-none sm:text-[1.6rem]"
        >
          {question.prompt}
        </h2>

        <fieldset className="mt-6">
          <legend className="sr-only">Cavab variantını seçin</legend>
          <div className="grid gap-3">
            {question.options.map((option, index) => {
              const selected = selectedIndex === index;
              const inputId = `${question.id}-option-${index}`;
              return (
                <label
                  key={inputId}
                  htmlFor={inputId}
                  className={cn(
                    'group relative flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition duration-200 sm:gap-4 sm:p-5',
                    selected
                      ? 'border-navy-900 bg-navy-50 shadow-[inset_0_0_0_1px_var(--color-navy-900)]'
                      : 'border-navy-900/10 bg-white hover:border-navy-900/30 hover:bg-surface',
                  )}
                >
                  <input
                    id={inputId}
                    type="radio"
                    name={question.id}
                    value={index}
                    checked={selected}
                    onChange={() => onSelect(index)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={cn(
                      'flex size-8 shrink-0 items-center justify-center rounded-full border font-display text-[0.76rem] font-extrabold transition duration-200',
                      selected
                        ? 'border-neon-500 bg-neon-500 text-navy-950'
                        : 'border-navy-900/15 bg-white text-navy-700 group-hover:border-navy-900/35',
                    )}
                  >
                    {OPTION_LETTERS[index]}
                  </span>
                  <span className="flex-1 pt-1 text-[0.94rem] font-semibold leading-6 text-navy-950 sm:text-[1rem] sm:leading-7">
                    {option}
                  </span>
                  <span
                    aria-hidden="true"
                    className={cn(
                      'mt-1 flex size-5 shrink-0 items-center justify-center rounded-full border transition duration-200',
                      selected
                        ? 'border-navy-900 bg-navy-900 text-white'
                        : 'border-navy-900/15 bg-white text-transparent',
                    )}
                  >
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 rounded-2xl outline-3 outline-offset-2 outline-transparent peer-focus-visible:outline-navy-900"
                  />
                </label>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="mt-7 flex flex-col-reverse gap-3 border-t border-navy-900/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <SecondaryButton
          onClick={onPrev}
          disabled={isFirst}
          icon={<ArrowLeft className="size-4" strokeWidth={2.2} aria-hidden="true" />}
          className="w-full sm:w-auto"
        >
          Əvvəlki
        </SecondaryButton>
        <PrimaryButton
          onClick={isLast ? onRequestFinish : onNext}
          className="w-full sm:w-auto"
        >
          {isLast ? 'Nəticəni gör' : 'Növbəti sual'}
        </PrimaryButton>
      </div>

      <div className="mt-4 text-center">
        <button
          type="button"
          onClick={onRequestFinish}
          className="link-underline rounded-sm text-[0.78rem] font-bold text-muted transition hover:text-navy-900"
        >
          Testi vaxtından əvvəl bitir
        </button>
      </div>
    </div>
  );
}
