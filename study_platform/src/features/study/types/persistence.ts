import type { StudyPage } from './study'

export interface PersistedStudySession {
  id: string
  prolific_pid: string | null
  session_id: string | null
  study_id: string | null
  status: 'started' | 'in_progress' | 'completed'
}

export interface SavePageSubmissionInput {
  ids: {
    prolificPid: string | null
    sessionId: string | null
    studyId: string | null
  }
  page: StudyPage
  elapsedSeconds: number
  responsePayload: Record<string, unknown>
}
