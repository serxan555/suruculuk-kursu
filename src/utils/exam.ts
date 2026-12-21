import type { ExamQuestion } from '../types';
import type { ExamResult } from '../types/exam';

/**
 * Nəticəni hesablayır: cavabsız suallar səhv sayılır,
 * lakin nəticədə ayrıca "cavabsız" kimi göstərilir.
 */
export function scoreExam(
  questions: readonly ExamQuestion[],
  answers: Readonly<Record<string, number>>,
): ExamResult {
  let correctCount = 0;
  let incorrectCount = 0;
  let unansweredCount = 0;

  const items = questions.map((question) => {
    const selectedIndex = Object.prototype.hasOwnProperty.call(answers, question.id)
      ? answers[question.id]
      : null;
    const isCorrect = selectedIndex === question.correctIndex;

    if (selectedIndex === null) {
      unansweredCount += 1;
    } else if (isCorrect) {
      correctCount += 1;
    } else {
      incorrectCount += 1;
    }

    return { question, selectedIndex, isCorrect };
  });

  const total = questions.length;
  return {
    total,
    correctCount,
    incorrectCount,
    unansweredCount,
    percentage: total === 0 ? 0 : Math.round((correctCount / total) * 100),
    items,
  };
}

export function formatExamTime(totalSeconds: number): string {
  const safeSeconds = Math.max(0, Math.ceil(totalSeconds));
  const minutes = Math.floor(safeSeconds / 60);
  const seconds = safeSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

export function getExamFeedback(percentage: number): { title: string; text: string } {
  if (percentage >= 80) {
    return {
      title: 'Əla nəticə!',
      text: 'Nümunə suallar üzrə bilikləriniz güclüdür. Real təlimlə praktiki bacarıqları da möhkəmləndirin.',
    };
  }
  if (percentage >= 60) {
    return {
      title: 'Yaxşı nəticə!',
      text: 'Əsasları bilirsiniz. Səhv cavab verdiyiniz mövzuları təkrar etməyiniz faydalı olar.',
    };
  }
  return {
    title: 'Təkrar etməyə dəyər.',
    text: 'Nəticə nəzəri hazırlığa daha çox diqqət yetirməyin vacib olduğunu göstərir. İzahları nəzərdən keçirin.',
  };
}

export const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;
