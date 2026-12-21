import { ArrowRight, ClipboardCheck, Info, ListChecks, RefreshCcw, Timer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PageContainer } from '../components/common/PageContainer';
import { PageHero } from '../components/layout/PageHero';
import { ExamFinishDialog } from '../components/exam/ExamFinishDialog';
import { ExamResults } from '../components/exam/ExamResults';
import { ExamRunner } from '../components/exam/ExamRunner';
import { ExamStartCard } from '../components/exam/ExamStartCard';
import {
  EXAM_DURATION_SECONDS,
  examDisclaimer,
  examQuestions,
} from '../data/examQuestions';
import { useExam } from '../hooks/useExam';

const howItWorks = [
  { icon: ListChecks, text: 'Nümunə sualları diqqətlə oxuyun.' },
  { icon: ClipboardCheck, text: 'Dörd variantdan doğru hesab etdiyiniz cavabı seçin.' },
  { icon: RefreshCcw, text: 'Suallar arasında əvvəlki və növbəti keçidləri edin.' },
  { icon: Timer, text: 'Testi bitirdikdə nəticəni və izahları nəzərdən keçirin.' },
];

export default function ExamPage() {
  const { state, result, start, select, next, prev, finish, restart } = useExam(
    examQuestions,
    EXAM_DURATION_SECONDS,
  );
  const [finishDialogOpen, setFinishDialogOpen] = useState(false);
  const answeredCount = Object.keys(state.answers).length;
  const unansweredCount = examQuestions.length - answeredCount;
  const currentQuestion = examQuestions[state.currentIndex] ?? examQuestions[0];
  const selectedIndex =
    currentQuestion && Object.prototype.hasOwnProperty.call(state.answers, currentQuestion.id)
      ? state.answers[currentQuestion.id]
      : null;

  useEffect(() => {
    if (state.status === 'finished') setFinishDialogOpen(false);
  }, [state.status]);

  useEffect(() => {
    if (state.status !== 'active') return;
    const frameId = window.requestAnimationFrame(() => {
      document.getElementById('exam-question-heading')?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [state.status, state.attempt]);

  useEffect(() => {
    if (state.status === 'idle') return;
    const frameId = window.requestAnimationFrame(() => {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      document.getElementById('exam-panel')?.scrollIntoView({
        block: 'start',
        behavior: reduceMotion ? 'auto' : 'smooth',
      });
    });
    return () => window.cancelAnimationFrame(frameId);
  }, [state.status, state.attempt]);

  const handleRequestFinish = () => {
    if (state.status !== 'active') return;
    if (unansweredCount === 0) {
      finish();
    } else {
      setFinishDialogOpen(true);
    }
  };

  const confirmFinish = () => {
    setFinishDialogOpen(false);
    finish();
  };

  return (
    <div className="page-enter">
      <PageHero
        eyebrow="Onlayn imtahan"
        currentLabel="Onlayn imtahan"
        title="Biliklərini yoxla!"
        description="Yol hərəkəti qaydaları üzrə nümunə suallarla biliklərini qısa şəkildə yoxla. Bu test rəsmi imtahan deyil."
        index="05"
        icon={ClipboardCheck}
      />

      <section className="bg-surface py-14 sm:py-16 lg:py-24">
        <PageContainer>
          <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_320px] xl:grid-cols-[minmax(0,1fr)_340px] xl:gap-8">
            <div id="exam-panel" className="scroll-mt-28">
              {state.status === 'idle' && (
                <ExamStartCard
                  questionCount={examQuestions.length}
                  durationSeconds={EXAM_DURATION_SECONDS}
                  onStart={start}
                />
              )}

              {state.status === 'active' && currentQuestion && (
                <ExamRunner
                  question={currentQuestion}
                  questionIndex={state.currentIndex}
                  total={examQuestions.length}
                  selectedIndex={selectedIndex}
                  remainingSeconds={state.remainingSeconds}
                  answeredCount={answeredCount}
                  onSelect={(optionIndex) => select(currentQuestion.id, optionIndex)}
                  onPrev={prev}
                  onNext={next}
                  onRequestFinish={handleRequestFinish}
                />
              )}

              {state.status === 'finished' && (
                <ExamResults
                  key={`${state.attempt}-${state.finishReason}`}
                  result={result}
                  finishReason={state.finishReason}
                  onRestart={restart}
                />
              )}
            </div>

            <aside className="space-y-5 lg:sticky lg:top-28" aria-label="Test haqqında məlumat">
              <div className="rounded-[1.75rem] border border-navy-900/[0.07] bg-white p-6 shadow-soft">
                <h2 className="font-display text-[1.16rem] font-extrabold tracking-[-0.025em] text-navy-950">
                  Necə işləyir?
                </h2>
                <ol className="mt-5 space-y-4">
                  {howItWorks.map((step, index) => {
                    const Icon = step.icon;
                    return (
                      <li key={step.text} className="flex gap-3.5">
                        <span className="relative flex size-9 shrink-0 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                          <Icon className="size-[17px]" strokeWidth={1.9} aria-hidden="true" />
                          <span className="absolute -right-1.5 -top-1.5 flex size-4 items-center justify-center rounded-full bg-navy-950 font-display text-[0.55rem] font-extrabold text-neon-400">
                            {index + 1}
                          </span>
                        </span>
                        <p className="pt-1.5 text-[0.83rem] font-medium leading-6 text-muted">
                          {step.text}
                        </p>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <div
                data-surface="dark"
                className="navy-backdrop relative overflow-hidden rounded-[1.75rem] border border-white/10 p-6 text-white"
              >
                <div className="hero-grid pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="relative z-10">
                  <span className="flex size-10 items-center justify-center rounded-2xl bg-neon-500 text-navy-950">
                    <Info className="size-[19px]" strokeWidth={2.1} aria-hidden="true" />
                  </span>
                  <h2 className="mt-4 font-display text-[1.1rem] font-extrabold tracking-[-0.02em] text-white">
                    Nümunə test haqqında
                  </h2>
                  <p className="mt-2.5 text-[0.82rem] leading-6 text-navy-100/75">
                    {examDisclaimer}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-3 py-1.5 text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-neon-300">
                    <span className="size-1.5 rounded-full bg-neon-400" aria-hidden="true" />
                    Rəsmi imtahan deyil
                  </span>
                </div>
              </div>

              <div className="rounded-[1.75rem] border border-navy-900/[0.07] bg-white p-6">
                <h2 className="font-display text-[1.03rem] font-extrabold tracking-[-0.02em] text-navy-950">
                  Təlimə başlamağa hazırsınız?
                </h2>
                <p className="mt-2 text-[0.83rem] leading-6 text-muted">
                  Nəzəri hazırlıq, praktiki sürüş və imtahana hazırlıq proqramları ilə tanış olun.
                </p>
                <Link
                  to="/elaqe#qeydiyyat"
                  className="group mt-4 inline-flex items-center gap-2 rounded-sm font-display text-[0.84rem] font-extrabold text-navy-950"
                >
                  <span className="link-underline">Qeydiyyatdan keç</span>
                  <ArrowRight className="arrow-nudge size-4" aria-hidden="true" />
                </Link>
              </div>
            </aside>
          </div>
        </PageContainer>
      </section>

      <ExamFinishDialog
        open={finishDialogOpen}
        unansweredCount={unansweredCount}
        onConfirm={confirmFinish}
        onResume={() => setFinishDialogOpen(false)}
      />
    </div>
  );
}
