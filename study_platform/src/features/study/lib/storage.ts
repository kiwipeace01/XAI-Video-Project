import type { StudyResponses } from '../types/study'

const RESPONSE_DRAFT_KEY = 'study-response-draft'

export function readDraftResponses(): StudyResponses {
  if (typeof window === 'undefined') {
    return {}
  }

  const raw = window.localStorage.getItem(RESPONSE_DRAFT_KEY)

  if (!raw) {
    return {}
  }

  try {
    return JSON.parse(raw) as StudyResponses
  } catch {
    return {}
  }
}

export function writeDraftResponses(responses: StudyResponses) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(RESPONSE_DRAFT_KEY, JSON.stringify(responses))
}

export function readStoredString(key: string) {
  if (typeof window === 'undefined') {
    return null
  }

  return window.localStorage.getItem(key)
}

export function writeStoredString(key: string, value: string) {
  if (typeof window === 'undefined') {
    return
  }

  window.localStorage.setItem(key, value)
}
