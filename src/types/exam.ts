import type { ExamQuestion } from './index';

export type ExamStatus = 'idle' | 'active' | 'finished';
export type ExamFinishReason = 'submitted' | 'timeout';

export interface ExamState {
  status: ExamStatus;
  currentIndex: number;
  answers: Record<string, number>;
  deadline: number | null;
  remainingSeconds: number;
  finishReason: ExamFinishReason | null;
  attempt: number;
}

export type ExamAction =
  | { type: 'START'; now: number; duration: number }
  | { type: 'SELECT'; questionId: string; optionIndex: number }
  | { type: 'NEXT'; total: number }
  | { type: 'PREV' }
  | { type: 'FINISH'; reason: ExamFinishReason }
  | { type: 'TICK'; now: number }
  | { type: 'RESTART'; now: number; duration: number }
  | { type: 'RESET'; duration: number };

export interface ExamQuestionResult {
  question: ExamQuestion;
  selectedIndex: number | null;
  isCorrect: boolean;
}

export interface ExamResult {
  total: number;
  correctCount: number;
  incorrectCount: number;
  unansweredCount: number;
  percentage: number;
  items: ExamQuestionResult[];
}
