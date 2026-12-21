import { useCallback, useEffect, useMemo, useReducer } from 'react';
import type { ExamQuestion } from '../types';
import type { ExamAction, ExamState } from '../types/exam';
import { scoreExam } from '../utils/exam';

export function createInitialExamState(duration: number): ExamState {
  return {
    status: 'idle',
    currentIndex: 0,
    answers: {},
    deadline: null,
    remainingSeconds: duration,
    finishReason: null,
    attempt: 0,
  };
}

export function examReducer(state: ExamState, action: ExamAction): ExamState {
  switch (action.type) {
    case 'START':
      return {
        ...state,
        status: 'active',
        currentIndex: 0,
        answers: {},
        deadline: action.now + action.duration * 1000,
        remainingSeconds: action.duration,
        finishReason: null,
      };
    case 'SELECT':
      if (state.status !== 'active') return state;
      return {
        ...state,
        answers: { ...state.answers, [action.questionId]: action.optionIndex },
      };
    case 'NEXT':
      if (state.status !== 'active') return state;
      return {
        ...state,
        currentIndex: Math.min(state.currentIndex + 1, Math.max(0, action.total - 1)),
      };
    case 'PREV':
      if (state.status !== 'active') return state;
      return { ...state, currentIndex: Math.max(0, state.currentIndex - 1) };
    case 'FINISH':
      if (state.status !== 'active') return state;
      return {
        ...state,
        status: 'finished',
        deadline: null,
        finishReason: action.reason,
      };
    case 'TICK': {
      if (state.status !== 'active' || state.deadline === null) return state;
      const remaining = Math.max(0, Math.ceil((state.deadline - action.now) / 1000));
      if (remaining <= 0) {
        return {
          ...state,
          status: 'finished',
          deadline: null,
          remainingSeconds: 0,
          finishReason: 'timeout',
        };
      }
      if (remaining === state.remainingSeconds) return state;
      return { ...state, remainingSeconds: remaining };
    }
    case 'RESTART':
      return {
        ...createInitialExamState(action.duration),
        status: 'active',
        deadline: action.now + action.duration * 1000,
        attempt: state.attempt + 1,
      };
    case 'RESET':
      return {
        ...createInitialExamState(action.duration),
        attempt: state.attempt + 1,
      };
    default:
      return state;
  }
}

export function useExam(questions: readonly ExamQuestion[], duration: number) {
  const [state, dispatch] = useReducer(
    examReducer,
    duration,
    createInitialExamState,
  );

  const result = useMemo(() => scoreExam(questions, state.answers), [questions, state.answers]);

  useEffect(() => {
    if (state.status !== 'active') return;
    const tick = () => dispatch({ type: 'TICK', now: Date.now() });
    tick();
    const intervalId = window.setInterval(tick, 500);
    return () => window.clearInterval(intervalId);
  }, [state.status]);

  const start = useCallback(() => {
    dispatch({ type: 'START', now: Date.now(), duration });
  }, [duration]);

  const select = useCallback((questionId: string, optionIndex: number) => {
    dispatch({ type: 'SELECT', questionId, optionIndex });
  }, []);

  const next = useCallback(() => {
    dispatch({ type: 'NEXT', total: questions.length });
  }, [questions.length]);

  const prev = useCallback(() => {
    dispatch({ type: 'PREV' });
  }, []);

  const finish = useCallback((reason: 'submitted' | 'timeout' = 'submitted') => {
    dispatch({ type: 'FINISH', reason });
  }, []);

  const restart = useCallback(() => {
    dispatch({ type: 'RESTART', now: Date.now(), duration });
  }, [duration]);

  return { state, result, start, select, next, prev, finish, restart };
}
