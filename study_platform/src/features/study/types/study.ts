export type StudyPageKind =
  | 'consent'
  | 'instructions'
  | 'videoTask'
  | 'questionnaire'
  | 'complete'

export type QuestionKind =
  | 'text'
  | 'textarea'
  | 'singleSelect'
  | 'multiSelect'
  | 'boolean'
  | 'likert'

export interface StudyQuestionOption {
  value: string
  label: string
  description?: string
}

export interface StudyQuestion {
  id: string
  kind: QuestionKind
  label: string
  helpText?: string
  required?: boolean
  options?: StudyQuestionOption[]
  sectionTitle?: string
  sectionDescription?: string
}

export interface StudyPage {
  id: string
  kind: StudyPageKind
  path: string
  title: string
  description: string
  shortTitle?: string
  taskPrompt?: string
  videoNumber?: number
  taskNumber?: number
  questionnaireNumber?: number
  questions?: StudyQuestion[]
}

export interface ProlificIdentifiers {
  prolificPid: string | null
  sessionId: string | null
  studyId: string | null
}

export interface StudySession {
  ids: ProlificIdentifiers
  consented: boolean | null
  startedAt: string | null
  submittedAt: string | null
  status: 'idle' | 'started' | 'in_progress' | 'submitted'
}

export type StudyResponses = Record<string, string | string[] | boolean | number>
