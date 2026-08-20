import { MockAttempt } from '../types';

const STORAGE_KEYS = {
  MOCK_ATTEMPTS: 'nqt_terminal_mock_attempts_v1',
  PRACTICE_PROGRESS: 'nqt_terminal_practice_progress_v1',
  BOOKMARKED_TOPICS: 'nqt_terminal_bookmarked_topics_v1'
};

export const getStoredMockAttempts = (): MockAttempt[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.MOCK_ATTEMPTS);
    if (!data) return [];
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to load mock attempts from storage', e);
    return [];
  }
};

export const saveMockAttempt = (attempt: MockAttempt): void => {
  try {
    const existing = getStoredMockAttempts();
    const updated = [attempt, ...existing].slice(0, 20); // keep last 20 attempts
    localStorage.setItem(STORAGE_KEYS.MOCK_ATTEMPTS, JSON.stringify(updated));
  } catch (e) {
    console.error('Failed to save mock attempt', e);
  }
};

export const clearStoredMockAttempts = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.MOCK_ATTEMPTS);
  } catch (e) {
    console.error('Failed to clear mock attempts', e);
  }
};

export const getStoredPracticeProgress = (): Record<string, { selectedOption: number; isCorrect: boolean; timestamp: number }> => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.PRACTICE_PROGRESS);
    if (!data) return {};
    return JSON.parse(data);
  } catch (e) {
    return {};
  }
};

export const savePracticeAnswer = (questionId: string, selectedOption: number, isCorrect: boolean): void => {
  try {
    const existing = getStoredPracticeProgress();
    existing[questionId] = { selectedOption, isCorrect, timestamp: Date.now() };
    localStorage.setItem(STORAGE_KEYS.PRACTICE_PROGRESS, JSON.stringify(existing));
  } catch (e) {
    console.error('Failed to save practice answer', e);
  }
};

export const clearPracticeProgress = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.PRACTICE_PROGRESS);
  } catch (e) {
    console.error('Failed to clear practice progress', e);
  }
};

export const getBookmarkedTopics = (): string[] => {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.BOOKMARKED_TOPICS);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    return [];
  }
};

export const clearBookmarkedTopics = (): void => {
  try {
    localStorage.removeItem(STORAGE_KEYS.BOOKMARKED_TOPICS);
  } catch (e) {
    console.error('Failed to clear bookmarked topics', e);
  }
};

export const toggleBookmarkTopic = (topicId: string): string[] => {
  try {
    const current = getBookmarkedTopics();
    const exists = current.includes(topicId);
    const updated = exists ? current.filter(id => id !== topicId) : [...current, topicId];
    localStorage.setItem(STORAGE_KEYS.BOOKMARKED_TOPICS, JSON.stringify(updated));
    return updated;
  } catch (e) {
    return [];
  }
};
