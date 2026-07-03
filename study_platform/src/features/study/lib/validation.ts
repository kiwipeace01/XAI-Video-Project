import type { StudyQuestion } from '../types/study'

export function isQuestionAnswered(
  question: StudyQuestion,
  value: string | string[] | boolean | undefined,
) {
  if (!question.required) {
    return true
  }

  if (typeof value === 'boolean') {
    return true
  }

  if (Array.isArray(value)) {
    return value.length > 0
  }

  return typeof value === 'string' && value.trim().length > 0
}
