import type { StudyQuestion } from '../types/study'
import { explanationLikertQuestions } from './likertScales'

export interface ExplanationCardDefinition {
  id: string
  title: string
  videoLabel: string
  questions: StudyQuestion[]
}

function cloneExplanationQuestions(): StudyQuestion[] {
  return explanationLikertQuestions.map((question) => ({
    ...question,
    options: question.options?.map((option) => ({ ...option })),
  }))
}

export const explanationCardsBase: ExplanationCardDefinition[] = [
  {
    id: 'saliency',
    title: 'GradCAM Explanation',
    videoLabel: 'GradCAM explanation video',
    questions: cloneExplanationQuestions(),
  },
  {
    id: 'feature-trace',
    title: 'Anchor Explanation',
    videoLabel: 'Anchor explanation video',
    questions: cloneExplanationQuestions(),
  },
  {
    id: 'counterfactual',
    title: 'Counterfactual Explanation',
    videoLabel: 'Counterfactual explanation video',
    questions: cloneExplanationQuestions(),
  },
  {
    id: 'object-tracking',
    title: 'Similarity Explanation',
    videoLabel: 'Similarity explanation video',
    questions: cloneExplanationQuestions(),
  },
]
