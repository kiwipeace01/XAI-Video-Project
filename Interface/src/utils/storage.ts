import { StoredStudyState } from '../types/study';

export const STORAGE_KEY = 'xai-video-study-session';

export function readStoredState() {
  const stored = localStorage.getItem(STORAGE_KEY);

  if (!stored) {
    return null;
  }

  try {
    return JSON.parse(stored) as StoredStudyState;
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return null;
  }
}

export function writeStoredState(state: StoredStudyState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

export function clearStoredState() {
  localStorage.removeItem(STORAGE_KEY);
}
