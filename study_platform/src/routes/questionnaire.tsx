import { Alert, Paper, SimpleGrid, Stack, Text, Title } from '@mantine/core'
import { useNavigate, useRouterState } from '@tanstack/react-router'
import { IconInfoCircle } from '@tabler/icons-react'
import { LikertScaleField } from '../features/study/components/LikertScaleField'
import { StudyNavigation } from '../features/study/components/StudyNavigation'
import { getStudyPageByPath } from '../features/study/config/studyFlow'
import { useCurrentStudyPage } from '../features/study/hooks/useCurrentStudyPage'
import { usePageElapsedTime } from '../features/study/hooks/usePageElapsedTime'
import { useStudyPersistence } from '../features/study/hooks/useStudyPersistence'
import { useStudyResponses } from '../features/study/hooks/useStudyResponses'
import { useStudySession } from '../features/study/hooks/useStudySession'

export function QuestionnaireRoute() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const navigate = useNavigate()
  const currentPage = getStudyPageByPath(pathname)
  const { nextPage } = useCurrentStudyPage()
  const { responses, saveResponse } = useStudyResponses()
  const { ids } = useStudySession()
  const { elapsedSeconds } = usePageElapsedTime(currentPage?.id)
  const { persistPageSubmission, isSaving } = useStudyPersistence({ ids })

  if (!currentPage?.questions) {
    return (
      <Alert color="red" title="Questionnaire not configured" icon={<IconInfoCircle size={16} />}>
        No questionnaire definition was found for this route.
      </Alert>
    )
  }

  const questions = currentPage.questions

  const sections = questions.reduce<
    Array<{
      id: string
      title: string
      description?: string
      questions: typeof questions
    }>
  >((groupedSections, question) => {
    if (question.sectionTitle) {
      groupedSections.push({
        id: question.sectionTitle,
        title: question.sectionTitle,
        description: question.sectionDescription,
        questions: [question],
      })

      return groupedSections
    }

    const currentSection = groupedSections[groupedSections.length - 1]

    if (currentSection) {
      currentSection.questions.push(question)
    }

    return groupedSections
  }, [])
  const hasAnsweredAllQuestions = questions.every((question) => {
    const value = responses[question.id]

    return typeof value === 'string' && value.length > 0
  })

  return (
    <Stack gap="lg">
      <SimpleGrid cols={{ base: 1, lg: 2 }} spacing="lg" verticalSpacing="lg">
        {sections.map((section) => (
          <Paper key={section.id} withBorder p="xl">
            <Stack gap="lg">
              <div>
                <Title order={2}>{section.title}</Title>
                {section.description ? (
                  <Text c="dimmed" mt={4}>
                    {section.description}
                  </Text>
                ) : null}
              </div>

              {section.questions.map((question) => (
                <LikertScaleField
                  key={question.id}
                  question={question}
                  value={responses[question.id]}
                  onChange={(value) => void saveResponse(question.id, value)}
                />
              ))}
            </Stack>
          </Paper>
        ))}
      </SimpleGrid>

      <StudyNavigation
        nextDisabled={!hasAnsweredAllQuestions || isSaving}
        onNextClick={() => {
          void (async () => {
            if (!currentPage || !nextPage) {
              return
            }

            const responsePayload = Object.fromEntries(
              questions.map((question) => [question.id, responses[question.id] ?? null]),
            )

            await persistPageSubmission({
              page: currentPage,
              elapsedSeconds,
              responsePayload,
            })

            await navigate({ to: nextPage.path })
          })()
        }}
      />
    </Stack>
  )
}
