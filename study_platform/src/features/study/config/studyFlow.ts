import type { StudyPage } from '../types/study'
import { createQuestionnaireQuestions } from './likertScales'
import { consentPageTitle } from './consentContent'

export const prolificCompletionCode = 'REPLACE_WITH_PROLIFIC_CODE'

export interface StudySection {
  id: string
  title: string
  shortTitle: string
}

export const studySections: StudySection[] = [
  { id: 'consent', title: 'Consent', shortTitle: 'Consent' },
  { id: 'instructions', title: 'Instructions', shortTitle: 'Instructions' },
  { id: 'video-1', title: 'Video 1', shortTitle: 'Video 1' },
  { id: 'video-2', title: 'Video 2', shortTitle: 'Video 2' },
  { id: 'video-3', title: 'Video 3', shortTitle: 'Video 3' },
  { id: 'video-4', title: 'Video 4', shortTitle: 'Video 4' },
  { id: 'complete', title: 'Completion', shortTitle: 'Complete' },
]

const videoTaskPrompts: Record<string, string> = {
  '1-1': 'Are any of the pedestrians carrying a green umbrella?',
  '1-2': 'Is there a blue van parked at the curb?',
  '2-1': 'Is a red car stopped near the crosswalk?',
  '2-2': 'Are two pedestrians walking side by side?',
  '3-1': 'Is a person pushing a stroller?',
  '3-2': 'Is a delivery van parked at the curb?',
  '4-1': 'Does anyone enter the scene carrying a backpack?',
  '4-2': 'Is a dog visible anywhere in the scene?',
}

function createVideoTaskPage(videoNumber: number, taskNumber: number): StudyPage {
  return {
    id: `video-${videoNumber}-task-${taskNumber}`,
    kind: 'videoTask',
    path: `/videos/${videoNumber}/tasks/${taskNumber}`,
    title: `Video ${videoNumber} - Task ${taskNumber}`,
    shortTitle: `V${videoNumber} T${taskNumber}`,
    description:
      'Dedicated page for the video player, task prompt, and participant response workflow.',
    taskPrompt: videoTaskPrompts[`${videoNumber}-${taskNumber}`] ?? 'Review the video and answer the task question.',
    videoNumber,
    taskNumber,
  }
}

function createQuestionnairePage(questionnaireNumber: number): StudyPage {
  return {
    id: `questionnaire-${questionnaireNumber}`,
    kind: 'questionnaire',
    path: `/questionnaires/${questionnaireNumber}`,
    title: `Questionnaire ${questionnaireNumber}`,
    shortTitle: `Q${questionnaireNumber}`,
    description: `Questionnaire that follows the Video ${questionnaireNumber} task block.`,
    questionnaireNumber,
    questions: createQuestionnaireQuestions(questionnaireNumber),
  }
}

export const studyPages: StudyPage[] = [
  {
    id: 'consent',
    kind: 'consent',
    path: '/',
    title: consentPageTitle,
    description: 'Present the consent form, participation terms, and consent decision.',
  },
  {
    id: 'instructions',
    kind: 'instructions',
    path: '/instructions',
    title: 'Instructions',
    description: 'Give participants the study instructions before the first video task.',
  },
  createVideoTaskPage(1, 1),
  createVideoTaskPage(1, 2),
  createQuestionnairePage(1),
  createVideoTaskPage(2, 1),
  createVideoTaskPage(2, 2),
  createQuestionnairePage(2),
  createVideoTaskPage(3, 1),
  createVideoTaskPage(3, 2),
  createQuestionnairePage(3),
  createVideoTaskPage(4, 1),
  createVideoTaskPage(4, 2),
  {
    id: 'complete',
    kind: 'complete',
    path: '/complete',
    title: 'Complete',
    description: 'Display the Prolific completion code and final submission status.',
  },
]

export function getStudyPageById(pageId: string) {
  return studyPages.find((page) => page.id === pageId)
}

export function getStudyPageByPath(pathname: string) {
  return studyPages.find((page) => page.path === pathname)
}

export function getStudyPageIndex(pathname: string) {
  return studyPages.findIndex((page) => page.path === pathname)
}

export function getPreviousStudyPage(pathname: string) {
  const currentIndex = getStudyPageIndex(pathname)

  if (currentIndex <= 0) {
    return null
  }

  return studyPages[currentIndex - 1]
}

export function getNextStudyPage(pathname: string) {
  const currentIndex = getStudyPageIndex(pathname)

  if (currentIndex < 0 || currentIndex >= studyPages.length - 1) {
    return null
  }

  return studyPages[currentIndex + 1]
}

export function getStudySectionIdForPage(page: StudyPage) {
  if (page.kind === 'consent') {
    return 'consent'
  }

  if (page.kind === 'instructions') {
    return 'instructions'
  }

  if (page.kind === 'complete') {
    return 'complete'
  }

  return `video-${page.videoNumber ?? page.questionnaireNumber}`
}

export function getStudySectionByPage(page: StudyPage) {
  const sectionId = getStudySectionIdForPage(page)
  return studySections.find((section) => section.id === sectionId) ?? studySections[0]
}
