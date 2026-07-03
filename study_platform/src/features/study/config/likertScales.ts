import type { StudyQuestion, StudyQuestionOption } from '../types/study'

function createLikertOption(value: number, label: string, description: string): StudyQuestionOption {
  return {
    value: `${value}`,
    label,
    description,
  }
}

export const agreementLikertOptions: StudyQuestionOption[] = [
  createLikertOption(1, '1', 'Strongly disagree'),
  createLikertOption(2, '2', 'Disagree'),
  createLikertOption(3, '3', 'Neither agree nor disagree'),
  createLikertOption(4, '4', 'Agree'),
  createLikertOption(5, '5', 'Strongly agree'),
]

export const explanationLikertQuestions: StudyQuestion[] = [
  {
    id: 'justification',
    kind: 'likert',
    label: 'How much does the explanation justify the prediction?',
    helpText: '1 = not at all, 5 = completely',
    required: true,
    options: [
      createLikertOption(1, '1', 'Not at all'),
      createLikertOption(2, '2', 'A little'),
      createLikertOption(3, '3', 'Moderately'),
      createLikertOption(4, '4', 'Quite a bit'),
      createLikertOption(5, '5', 'Completely'),
    ],
  },
  {
    id: 'trust',
    kind: 'likert',
    label: 'How much do you trust the prediction with the explanation?',
    helpText: '1 = do not trust it at all, 5 = trust it completely',
    required: true,
    options: [
      createLikertOption(1, '1', 'Do not trust it at all'),
      createLikertOption(2, '2', 'Trust it a little'),
      createLikertOption(3, '3', 'Trust it somewhat'),
      createLikertOption(4, '4', 'Trust it quite a bit'),
      createLikertOption(5, '5', 'Trust it completely'),
    ],
  },
  {
    id: 'detail',
    kind: 'likert',
    label: 'How would you rate the level of detail in the explanation?',
    helpText: 'This scale is centered on 3.',
    required: true,
    options: [
      createLikertOption(1, '1', 'Much too little detail'),
      createLikertOption(2, '2', 'Slightly too little detail'),
      createLikertOption(3, '3', 'The right amount of detail'),
      createLikertOption(4, '4', 'Slightly too much detail'),
      createLikertOption(5, '5', 'Much too much detail'),
    ],
  },
  {
    id: 'added-value',
    kind: 'likert',
    label: 'The explanation added value beyond the prediction alone.',
    helpText: '1 = strongly disagree, 5 = strongly agree',
    required: true,
    options: agreementLikertOptions,
  },
]

export function createQuestionnaireQuestions(questionnaireNumber: number): StudyQuestion[] {
  const sectionPrefix = `questionnaire-${questionnaireNumber}`

  return [
    {
      id: `${sectionPrefix}-trust-prediction`,
      kind: 'likert',
      sectionTitle: 'Trust / Reliance',
      sectionDescription:
        'These items focus only on whether the prediction felt trustworthy and usable during the task.',
      label: 'I trusted the prediction.',
      required: true,
      options: agreementLikertOptions,
    },
    {
      id: `${sectionPrefix}-trust-judgment`,
      kind: 'likert',
      label: 'I was confident in my judgment when using the prediction.',
      required: true,
      options: agreementLikertOptions,
    },
    {
      id: `${sectionPrefix}-trust-useful`,
      kind: 'likert',
      label: 'The prediction was useful for making the task decision.',
      required: true,
      options: agreementLikertOptions,
    },
    {
      id: `${sectionPrefix}-quality-accurate`,
      kind: 'likert',
      sectionTitle: 'Perceived Prediction Quality',
      sectionDescription:
        'These items measure how good the prediction itself seemed, without evaluating the explanation.',
      label: 'The prediction seemed accurate.',
      required: true,
      options: agreementLikertOptions,
    },
    {
      id: `${sectionPrefix}-quality-consistent`,
      kind: 'likert',
      label: 'The prediction seemed consistent across cases.',
      required: true,
      options: agreementLikertOptions,
    },
    {
      id: `${sectionPrefix}-quality-correct`,
      kind: 'likert',
      label: 'I believed the prediction was generally correct.',
      required: true,
      options: agreementLikertOptions,
    },
    {
      id: `${sectionPrefix}-workload-demanding`,
      kind: 'likert',
      sectionTitle: 'Task Workload / Effort',
      sectionDescription: 'These items focus only on how manageable the task felt.',
      label: 'The task felt mentally demanding.',
      required: true,
      options: agreementLikertOptions,
    },
    {
      id: `${sectionPrefix}-workload-effort`,
      kind: 'likert',
      label: 'Interpreting the prediction required effort.',
      required: true,
      options: agreementLikertOptions,
    },
    {
      id: `${sectionPrefix}-workload-frustrating`,
      kind: 'likert',
      label: 'The task felt frustrating at times.',
      required: true,
      options: agreementLikertOptions,
    },
    {
      id: `${sectionPrefix}-risk-risky`,
      kind: 'likert',
      sectionTitle: 'Risk / Future Use',
      sectionDescription:
        'These items focus on whether using the prediction felt acceptable and whether you would want this kind of support again.',
      label: 'Relying on the prediction felt risky in this task.',
      required: true,
      options: agreementLikertOptions,
    },
    {
      id: `${sectionPrefix}-risk-consequences`,
      kind: 'likert',
      label: 'Mistakes in this task could have serious consequences.',
      required: true,
      options: agreementLikertOptions,
    },
    {
      id: `${sectionPrefix}-risk-future-use`,
      kind: 'likert',
      label: 'I would want this kind of prediction support available in similar tasks.',
      required: true,
      options: agreementLikertOptions,
    },
  ]
}
