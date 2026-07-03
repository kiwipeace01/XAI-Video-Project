import type { ProlificIdentifiers } from '../types/study'

export function readProlificIdentifiers(search: string): ProlificIdentifiers {
  const params = new URLSearchParams(search)

  return {
    prolificPid: params.get('PROLIFIC_PID'),
    sessionId: params.get('SESSION_ID'),
    studyId: params.get('STUDY_ID'),
  }
}
