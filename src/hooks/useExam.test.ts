import { describe, expect, it } from 'vitest';
import { createInitialExamState, examReducer } from './useExam';

describe('examReducer', () => {
  it('testi başladır və geri sayımı qurur', () => {
    const state = examReducer(createInitialExamState(600), {
      type: 'START',
      now: 1_000,
      duration: 600,
    });
    expect(state.status).toBe('active');
    expect(state.deadline).toBe(601_000);
    expect(state.remainingSeconds).toBe(600);
    expect(state.answers).toEqual({});
  });

  it('cavab seçir, növbəti və əvvəlki suala keçir', () => {
    let state = examReducer(createInitialExamState(600), {
      type: 'START',
      now: 0,
      duration: 600,
    });
    state = examReducer(state, { type: 'SELECT', questionId: 'q1', optionIndex: 2 });
    expect(state.answers).toEqual({ q1: 2 });
    state = examReducer(state, { type: 'NEXT', total: 3 });
    expect(state.currentIndex).toBe(1);
    state = examReducer(state, { type: 'NEXT', total: 3 });
    state = examReducer(state, { type: 'NEXT', total: 3 });
    expect(state.currentIndex).toBe(2);
    state = examReducer(state, { type: 'PREV' });
    expect(state.currentIndex).toBe(1);
    state = examReducer(state, { type: 'PREV' });
    state = examReducer(state, { type: 'PREV' });
    expect(state.currentIndex).toBe(0);
  });

  it('vaxt bitəndə testi avtomatik tamamlayır', () => {
    let state = examReducer(createInitialExamState(600), {
      type: 'START',
      now: 0,
      duration: 600,
    });
    state = examReducer(state, { type: 'TICK', now: 1_000 });
    expect(state.remainingSeconds).toBe(599);
    state = examReducer(state, { type: 'TICK', now: 600_000 });
    expect(state.status).toBe('finished');
    expect(state.finishReason).toBe('timeout');
    expect(state.remainingSeconds).toBe(0);
  });

  it('bitdikdən sonra cavab dəyişmir və yenidən başlamaq olur', () => {
    let state = examReducer(createInitialExamState(600), {
      type: 'START',
      now: 0,
      duration: 600,
    });
    state = examReducer(state, { type: 'SELECT', questionId: 'q1', optionIndex: 1 });
    state = examReducer(state, { type: 'FINISH', reason: 'submitted' });
    expect(state.status).toBe('finished');
    state = examReducer(state, { type: 'SELECT', questionId: 'q1', optionIndex: 3 });
    expect(state.answers).toEqual({ q1: 1 });
    state = examReducer(state, { type: 'RESTART', now: 10_000, duration: 600 });
    expect(state.status).toBe('active');
    expect(state.answers).toEqual({});
    expect(state.attempt).toBe(1);
    expect(state.remainingSeconds).toBe(600);
    expect(state.finishReason).toBeNull();
    expect(state.currentIndex).toBe(0);
    expect(state.deadline).toBe(610_000);
  });
});
