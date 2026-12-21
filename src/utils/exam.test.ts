import { describe, expect, it } from 'vitest';
import { examQuestions } from '../data/examQuestions';
import { formatExamTime, getExamFeedback, scoreExam } from './exam';

describe('İmtahan nəticəsinin hesablanması', () => {
  const questions = examQuestions.slice(0, 4);

  it('boş cavablar cavabsız kimi hesablanır', () => {
    const result = scoreExam(questions, {});
    expect(result.correctCount).toBe(0);
    expect(result.incorrectCount).toBe(0);
    expect(result.unansweredCount).toBe(4);
    expect(result.percentage).toBe(0);
  });

  it('doğru, səhv və cavabsız cavabları ayırır', () => {
    const result = scoreExam(questions, {
      [questions[0].id]: questions[0].correctIndex,
      [questions[1].id]: questions[1].correctIndex,
      [questions[2].id]: (questions[2].correctIndex + 1) % 4,
    });
    expect(result.correctCount).toBe(2);
    expect(result.incorrectCount).toBe(1);
    expect(result.unansweredCount).toBe(1);
    expect(result.percentage).toBe(50);
  });

  it('hamısı doğru olduqda 100% qaytarır', () => {
    const answers = Object.fromEntries(questions.map((q) => [q.id, q.correctIndex]));
    const result = scoreExam(questions, answers);
    expect(result.percentage).toBe(100);
    expect(result.items.every((item) => item.isCorrect)).toBe(true);
  });

  it('demo suallarının hamısında bir doğru cavab və izah var', () => {
    expect(examQuestions.length).toBeGreaterThanOrEqual(10);
    for (const question of examQuestions) {
      expect(question.options).toHaveLength(4);
      expect(new Set(question.options).size).toBe(4);
      expect(question.correctIndex).toBeGreaterThanOrEqual(0);
      expect(question.correctIndex).toBeLessThan(4);
      expect(question.explanation.length).toBeGreaterThan(20);
    }
  });
});

describe('Köməkçi funksiyalar', () => {
  it('vaxtı MM:SS formatında göstərir', () => {
    expect(formatExamTime(600)).toBe('10:00');
    expect(formatExamTime(59)).toBe('00:59');
    expect(formatExamTime(0)).toBe('00:00');
    expect(formatExamTime(-5)).toBe('00:00');
  });

  it('nəticəyə uyğun rəy qaytarır', () => {
    expect(getExamFeedback(100).title).toBe('Əla nəticə!');
    expect(getExamFeedback(60).title).toBe('Yaxşı nəticə!');
    expect(getExamFeedback(20).title).toBe('Təkrar etməyə dəyər.');
  });
});
