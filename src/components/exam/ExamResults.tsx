import { Check, ChevronDown, CircleHelp, RotateCcw, X } from 'lucide-react';
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import type { ExamFinishReason, ExamQuestionResult, ExamResult } from '../../types/exam';
import { cn } from '../../utils/cn';
import { OPTION_LETTERS, getExamFeedback } from '../../utils/exam';
import { formatMessage, useI18n } from '../../i18n';
import { DecodeText } from '../common/DecodeText';
import { PrimaryButton } from '../common/PrimaryButton';
import { SecondaryButton } from '../common/SecondaryButton';

interface ExamResultsProps {
  result: ExamResult;
  finishReason: ExamFinishReason | null;
  onRestart: () => void;
}

type ReviewFilter = 'all' | 'incorrect' | 'correct';

function getItemStatus(item: ExamQuestionResult): 'correct' | 'incorrect' | 'unanswered' {
  if (item.selectedIndex === null) return 'unanswered';
  return item.isCorrect ? 'correct' : 'incorrect';
}

function ReviewItem({
  item,
  index,
  defaultOpen,
}: {
  item: ExamQuestionResult;
  index: number;
  defaultOpen: boolean;
}) {
  const { t } = useI18n();
  const status = getItemStatus(item);
  const { question, selectedIndex } = item;
  const statusLabel =
    status === 'correct'
      ? t.examResults.statusCorrect
      : status === 'incorrect'
        ? t.examResults.statusIncorrect
        : t.examResults.statusUnanswered;

  return (
    <details
      className="group rounded-2xl border border-line bg-card transition open:border-line-strong open:shadow-soft"
      open={defaultOpen}
    >
      <summary className="flex cursor-pointer list-none items-start gap-3 rounded-2xl p-4 outline-none [&::-webkit-details-marker]:hidden sm:items-center sm:gap-4 sm:p-5">
        <span
          className={cn(
            'mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-full sm:mt-0',
            status === 'correct' && 'bg-neon-500 text-navy-950',
            status === 'incorrect' && 'bg-[#b42318] text-white',
            status === 'unanswered' && 'bg-tint-strong text-accent-ink',
          )}
          aria-hidden="true"
        >
          {status === 'correct' ? (
            <Check className="size-4" strokeWidth={2.8} />
          ) : status === 'incorrect' ? (
            <X className="size-4" strokeWidth={2.8} />
          ) : (
            <CircleHelp className="size-4" strokeWidth={2.2} />
          )}
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[0.66rem] font-extrabold uppercase tracking-[0.13em] text-muted">
            {formatMessage(t.examResults.questionReview, {
              number: String(index + 1).padStart(2, '0'),
              status: statusLabel,
            })}
          </span>
          <span className="mt-1 block font-display text-[0.94rem] font-bold leading-6 tracking-[-0.015em] text-ink sm:text-[1rem]">
            {question.prompt}
          </span>
        </span>
        <ChevronDown
          className="mt-1 size-4 shrink-0 text-muted transition duration-300 group-open:rotate-180 sm:mt-0"
          aria-hidden="true"
        />
      </summary>

      <div className="border-t border-line px-4 pb-5 pt-4 sm:px-5">
        <div className="grid gap-2 text-[0.86rem] leading-6">
          <p
            className={cn(
              'font-semibold',
              status === 'correct'
                ? 'text-ink-soft'
                : status === 'incorrect'
                  ? 'text-danger'
                  : 'text-muted',
            )}
          >
            <span className="font-extrabold">{t.examResults.yourAnswer}</span>
            {selectedIndex !== null
              ? `${OPTION_LETTERS[selectedIndex]}. ${question.options[selectedIndex]}`
              : t.examResults.noAnswer}
          </p>
          {!item.isCorrect && (
            <p className="font-semibold text-ink-soft">
              <span className="font-extrabold">{t.examResults.correctAnswer}</span>
              {OPTION_LETTERS[question.correctIndex]}. {question.options[question.correctIndex]}
            </p>
          )}
        </div>
        <p className="mt-3 rounded-xl bg-surface px-4 py-3 text-[0.84rem] leading-6 text-muted">
          <span className="font-extrabold text-ink-soft">{t.examResults.explanation}</span>
          {question.explanation}
        </p>
      </div>
    </details>
  );
}

export function ExamResults({ result, finishReason, onRestart }: ExamResultsProps) {
  const { t, locale, path } = useI18n();
  const headingRef = useRef<HTMLHeadingElement>(null);
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const feedback = getExamFeedback(result.percentage, locale);
  const ringStyle = {
    '--score-angle': `${result.percentage * 3.6}deg`,
  } as CSSProperties;

  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true });
  }, []);

  const filteredItems = useMemo(() => {
    if (filter === 'correct') return result.items.filter((item) => item.isCorrect);
    if (filter === 'incorrect') return result.items.filter((item) => !item.isCorrect);
    return result.items;
  }, [filter, result.items]);

  const filters: Array<{ value: ReviewFilter; label: string; count: number }> = [
    { value: 'all', label: t.examResults.filterAll, count: result.total },
    { value: 'incorrect', label: t.examResults.filterIncorrect, count: result.incorrectCount + result.unansweredCount },
    { value: 'correct', label: t.examResults.filterCorrect, count: result.correctCount },
  ];

  const stats = [
    {
      label: t.examResults.statCorrect,
      value: result.correctCount,
      dotClass: 'bg-neon-400',
    },
    {
      label: t.examResults.statIncorrect,
      value: result.incorrectCount,
      dotClass: 'bg-[#ffb4a8]',
    },
    {
      label: t.examResults.statUnanswered,
      value: result.unansweredCount,
      dotClass: 'bg-white/35',
    },
  ];

  return (
    <div
      data-testid="exam-results"
      className="overflow-hidden rounded-[2rem] border border-line bg-card shadow-card"
    >
      <div
        data-surface="dark"
        className="navy-backdrop relative overflow-hidden p-6 text-white sm:p-8 lg:p-10"
      >
        <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
        <div
          className="pointer-events-none absolute -right-20 -top-24 size-72 rounded-full bg-amber-500/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-[0.65rem] font-extrabold uppercase tracking-[0.15em] text-white/80">
            <span
              className={cn(
                'size-1.5 rounded-full',
                finishReason === 'timeout' ? 'bg-[#ffb4a8]' : 'bg-neon-400',
              )}
              aria-hidden="true"
            />
            {finishReason === 'timeout' ? t.examResults.timeout : t.examResults.submitted}
          </span>

          <div className="mt-6 flex flex-col gap-7 lg:flex-row lg:items-center lg:justify-between lg:gap-10">
            <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div
                role="img"
                aria-label={formatMessage(t.examResults.resultAria, {
                  percentage: result.percentage,
                })}
                className="ring-conic relative flex size-[132px] shrink-0 items-center justify-center rounded-full"
                style={ringStyle}
              >
                <div className="flex size-[106px] flex-col items-center justify-center rounded-full bg-navy-950">
                  <span className="font-display text-[2.15rem] font-extrabold leading-none tracking-[-0.04em] text-white">
                    {result.percentage}%
                  </span>
                  <span className="mt-1.5 text-[0.6rem] font-extrabold uppercase tracking-[0.15em] text-white/65">
                    {t.examResults.resultLabel}
                  </span>
                </div>
              </div>

              <div>
                <h2
                  ref={headingRef}
                  tabIndex={-1}
                  className="font-display text-[clamp(1.85rem,3.6vw,2.75rem)] font-extrabold leading-[1.08] tracking-[-0.04em] text-white outline-none"
                >
                  {feedback.title}
                </h2>
                <p className="mt-3 max-w-[470px] text-[0.94rem] leading-7 text-navy-100/80">
                  {feedback.text}
                </p>
                <p className="mt-3 text-[0.76rem] font-semibold text-white/60">
                  {formatMessage(t.examResults.scoreLine, {
                    correct: result.correctCount,
                    total: result.total,
                  })}
                </p>
              </div>
            </div>

            <dl className="grid grid-cols-3 gap-2.5 lg:w-[270px] lg:shrink-0">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-white/10 bg-white/[0.055] px-3 py-4 text-center backdrop-blur-sm"
                >
                  <dt className="flex items-center justify-center gap-1.5 text-[0.67rem] font-bold text-white/65">
                    <span className={cn('size-1.5 rounded-full', stat.dotClass)} aria-hidden="true" />
                    {stat.label}
                  </dt>
                  <dd className="mt-2 font-display text-[1.75rem] font-extrabold leading-none text-white">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>

      <div className="p-5 sm:p-8 lg:p-10">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h3 className="font-display text-[1.4rem] font-extrabold tracking-[-0.03em] text-ink sm:text-[1.6rem]">
              {t.examResults.reviewTitle}
            </h3>
            <p className="mt-1.5 text-[0.87rem] leading-6 text-muted">
              {t.examResults.reviewHint}
            </p>
          </div>

          <div
            role="group"
            aria-label={t.examResults.filterAria}
            className="flex flex-wrap gap-2"
          >
            {filters.map((item) => {
              const active = filter === item.value;
              return (
                <button
                  key={item.value}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(item.value)}
                  className={cn(
                    'inline-flex items-center gap-1.5 rounded-full border px-3.5 py-2 text-[0.78rem] font-bold transition',
                    active
                      ? 'border-ink bg-ink text-on-ink'
                      : 'border-line bg-card text-muted hover:border-line-strong hover:text-ink',
                  )}
                >
                  <DecodeText text={item.label} />
                  <span className={cn('tabular-nums', active ? 'text-on-ink/70' : 'text-subtle')}>
                    {item.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {filteredItems.length > 0 ? (
          <div className="mt-6 space-y-3">
            {filteredItems.map((item, index) => (
              <ReviewItem
                key={`${filter}-${item.question.id}`}
                item={item}
                index={result.items.findIndex((entry) => entry.question.id === item.question.id)}
                defaultOpen={index === 0 && !item.isCorrect}
              />
            ))}
          </div>
        ) : (
          <div className="mt-6 rounded-2xl border border-line bg-surface p-6 text-center text-[0.9rem] text-muted">
            {t.examResults.emptyFilter}
          </div>
        )}

        <p className="mt-6 text-[0.78rem] leading-6 text-muted">
          {t.examResults.disclaimer}
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-line pt-6 sm:flex-row sm:flex-wrap">
          <PrimaryButton
            onClick={onRestart}
            icon={<RotateCcw className="size-[17px]" strokeWidth={2.2} aria-hidden="true" />}
            iconAfter={false}
          >
            {t.examResults.restart}
          </PrimaryButton>
          <SecondaryButton to={`${path.contact}#qeydiyyat`}>{t.examResults.register}</SecondaryButton>
        </div>
      </div>
    </div>
  );
}
