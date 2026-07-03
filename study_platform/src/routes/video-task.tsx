import { useMemo, useState } from 'react'
import {
  Accordion,
  Alert,
  Badge,
  Box,
  Button,
  Center,
  Group,
  Paper,
  Stack,
  Text,
  ThemeIcon,
} from '@mantine/core'
import { useElementSize } from '@mantine/hooks'
import { IconLock, IconPlayerPlay, IconSparkles } from '@tabler/icons-react'
import { useRouterState } from '@tanstack/react-router'
import { ConfidenceCard } from '../features/study/components/ConfidenceCard'
import { LikertScaleField } from '../features/study/components/LikertScaleField'
import { StudyNavigation } from '../features/study/components/StudyNavigation'
import { getStudyPageByPath } from '../features/study/config/studyFlow'
import { explanationCardsBase } from '../features/study/config/videoTaskConfig'
import { usePageElapsedTime } from '../features/study/hooks/usePageElapsedTime'
import { useStudyPersistence } from '../features/study/hooks/useStudyPersistence'
import { useStudyResponses } from '../features/study/hooks/useStudyResponses'
import { useStudySession } from '../features/study/hooks/useStudySession'
import { shuffleWithSeed } from '../features/study/lib/randomization'

function isNumericResponse(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value)
}

function isAnsweredLikert(value: unknown) {
  return typeof value === 'string' && value.length > 0
}

export function VideoTaskRoute() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })
  const currentPage = getStudyPageByPath(pathname)
  const { responses, saveResponse } = useStudyResponses()
  const { ids } = useStudySession()
  const { elapsedSeconds } = usePageElapsedTime(currentPage?.id)
  const { ref: leftPanelRef, height: leftPanelHeight } = useElementSize()
  const { persistPageSubmission, isSaving } = useStudyPersistence({ ids })

  const randomizationSeed = [
    currentPage?.id ?? 'video-task',
    ids.prolificPid ?? 'anonymous',
    ids.sessionId ?? 'session',
  ].join(':')

  const explanationCards = useMemo(() => {
    return shuffleWithSeed(explanationCardsBase, `${randomizationSeed}:cards`).map((card) => ({
      ...card,
      questions: shuffleWithSeed(card.questions, `${randomizationSeed}:${card.id}:questions`),
    }))
  }, [randomizationSeed])

  const initialConfidenceKey = `${currentPage?.id}:initial-confidence`
  const initialConfirmedKey = `${currentPage?.id}:initial-confirmed`
  const xaiSubmittedKey = `${currentPage?.id}:xai-submitted`
  const finalConfidenceKey = `${currentPage?.id}:final-confidence`
  const finalSubmittedKey = `${currentPage?.id}:final-submitted`

  const initialConfidence =
    isNumericResponse(responses[initialConfidenceKey]) ? responses[initialConfidenceKey] : 50
  const finalConfidence =
    isNumericResponse(responses[finalConfidenceKey]) ? responses[finalConfidenceKey] : 50
  const initialConfirmed = responses[initialConfirmedKey] === true
  const xaiSubmitted = responses[xaiSubmittedKey] === true
  const finalSubmitted = responses[finalSubmittedKey] === true

  const answeredExplanationCount = explanationCards.reduce((count, card) => {
    return (
      count +
      card.questions.filter((question) =>
        isAnsweredLikert(responses[`${currentPage?.id}:xai:${card.id}:${question.id}`]),
      ).length
    )
  }, 0)
  const totalExplanationQuestions = explanationCards.reduce(
    (count, card) => count + card.questions.length,
    0,
  )
  const canSubmitExplanations = answeredExplanationCount === totalExplanationQuestions
  const canOpenExplanations = initialConfirmed

  const [openedExplanationCard, setOpenedExplanationCard] = useState<string | null>(
    explanationCards[0]?.id ?? null,
  )

  if (!currentPage) {
    return (
      <Alert color="red" title="Task page not found">
        No video task configuration exists for this route.
      </Alert>
    )
  }

  return (
    <Stack gap="lg">
      <div className="video-task-layout">
        <div className="video-task-layout__column">
          <Paper
            ref={leftPanelRef}
            withBorder
            p="xl"
            className="task-column-panel"
          >
            <Stack gap="lg" className="task-column-panel__body">
              <div>
                <Badge variant="light" color="blue">
                  Video {currentPage.videoNumber} - Task {currentPage.taskNumber}
                </Badge>
                <Text className="task-section-title" mt="sm">
                  {currentPage.taskPrompt}
                </Text>
              </div>

              <Box className="video-frame">
                <Center h="100%">
                  <Stack gap="xs" align="center">
                    <ThemeIcon size={44} radius="xl" color="blue" variant="light">
                      <IconPlayerPlay size={22} />
                    </ThemeIcon>
                    <Text fw={600}>Video</Text>
                  </Stack>
                </Center>
              </Box>

              <ConfidenceCard
                title="Initial confidence"
                value={initialConfidence}
                disabled={initialConfirmed}
                buttonLabel={initialConfirmed ? 'Confirmed' : 'Confirm'}
                buttonDisabled={initialConfirmed}
                onChange={(value) => void saveResponse(initialConfidenceKey, value)}
                onSubmit={() => void saveResponse(initialConfirmedKey, true)}
              />

              <Paper
                withBorder
                p="lg"
                className={`task-secondary-panel${initialConfirmed ? ' ai-response-card' : ''}`}
              >
                {initialConfirmed ? (
                  <Stack gap="md">
                    <Group gap="sm">
                      <ThemeIcon size={28} radius="xl" color="blue" variant="light">
                        <IconSparkles size={16} />
                      </ThemeIcon>
                      <Text className="task-section-title">AI response</Text>
                    </Group>
                    <Paper withBorder p="md" className="ai-response-card__panel">
                      <Stack gap={4}>
                        <Text fw={600}>AI answer: Yes</Text>
                        <Text size="sm" c="dimmed">
                          AI confidence: 82%
                        </Text>
                      </Stack>
                    </Paper>
                  </Stack>
                ) : (
                  <Center className="task-locked-state task-locked-state--compact">
                    <Stack gap="sm" align="center">
                      <ThemeIcon size={40} radius="xl" color="blue" variant="light">
                        <IconLock size={20} />
                      </ThemeIcon>
                      <Text fw={600}>AI response locked</Text>
                    </Stack>
                  </Center>
                )}
              </Paper>
            </Stack>
          </Paper>
        </div>

        <div className="video-task-layout__column">
          <Paper
            withBorder
            p="xl"
            className="task-column-panel task-column-panel--scroll"
            style={
              leftPanelHeight > 0
                ? {
                    height: `${leftPanelHeight}px`,
                    maxHeight: `${leftPanelHeight}px`,
                  }
                : undefined
            }
          >
            <Stack gap="lg" className="task-column-panel__body">
              {!canOpenExplanations ? (
                <Center className="task-locked-state">
                  <Stack gap="sm" align="center">
                    <ThemeIcon size={40} radius="xl" color="blue" variant="light">
                      <IconLock size={20} />
                    </ThemeIcon>
                    <Text fw={600}>Explanations locked</Text>
                  </Stack>
                </Center>
              ) : null}

              {canOpenExplanations && !xaiSubmitted ? (
                <>
                  <Group justify="space-between" align="center">
                    <Text className="task-section-title">XAI explanations</Text>
                    <Badge variant="light" color="blue">
                      {answeredExplanationCount}/{totalExplanationQuestions}
                    </Badge>
                  </Group>

                  <Accordion
                    value={openedExplanationCard}
                    onChange={setOpenedExplanationCard}
                    variant="separated"
                    radius="md"
                  >
                    {explanationCards.map((card) => (
                      <Accordion.Item key={card.id} value={card.id}>
                        <Accordion.Control>
                          <Group justify="space-between" wrap="nowrap">
                              <Text fw={600}>{card.title}</Text>
                              <Badge variant="light" color="blue">
                              {
                                card.questions.filter((question) =>
                                  isAnsweredLikert(
                                    responses[`${currentPage.id}:xai:${card.id}:${question.id}`],
                                  ),
                                ).length
                              }
                              /4
                            </Badge>
                          </Group>
                        </Accordion.Control>
                        <Accordion.Panel>
                          <Stack gap="md">
                            <Box className="explanation-video-frame">
                              <Center h="100%">
                                <Stack gap="xs" align="center">
                                  <ThemeIcon size={36} radius="xl" color="blue" variant="light">
                                    <IconPlayerPlay size={18} />
                                  </ThemeIcon>
                                  <Text fw={600}>{card.videoLabel}</Text>
                                </Stack>
                              </Center>
                            </Box>

                            {card.questions.map((question) => {
                              const responseKey = `${currentPage.id}:xai:${card.id}:${question.id}`
                              const value =
                                typeof responses[responseKey] === 'string'
                                  ? responses[responseKey]
                                  : undefined

                              return (
                                <Paper key={question.id} withBorder p="md">
                                  <LikertScaleField
                                    question={question}
                                    value={value}
                                    onChange={(nextValue) => void saveResponse(responseKey, nextValue)}
                                  />
                                </Paper>
                              )
                            })}
                          </Stack>
                        </Accordion.Panel>
                      </Accordion.Item>
                    ))}
                  </Accordion>

                  <Group justify="space-between" align="center">
                    <Text size="sm" c={canSubmitExplanations ? 'blue.7' : 'dimmed'}>
                      {answeredExplanationCount} of {totalExplanationQuestions} complete
                    </Text>
                    <Button
                      onClick={() => void saveResponse(xaiSubmittedKey, true)}
                      disabled={!canSubmitExplanations}
                    >
                      Submit explanations
                    </Button>
                  </Group>
                </>
              ) : null}

              {xaiSubmitted ? (
                <ConfidenceCard
                  title="Final confidence"
                  value={finalConfidence}
                  disabled={finalSubmitted}
                  buttonLabel={finalSubmitted ? 'Submitted' : 'Submit final confidence'}
                  buttonDisabled={finalSubmitted || isSaving}
                  onChange={(value) => void saveResponse(finalConfidenceKey, value)}
                  onSubmit={() => {
                    void (async () => {
                      if (!currentPage) {
                        return
                      }

                      const responsePayload = Object.fromEntries(
                        Object.entries(responses).filter(([key]) => key.startsWith(`${currentPage.id}:`)),
                      )

                      responsePayload[initialConfidenceKey] = initialConfidence
                      responsePayload[initialConfirmedKey] = initialConfirmed
                      responsePayload[xaiSubmittedKey] = xaiSubmitted
                      responsePayload[finalConfidenceKey] = finalConfidence
                      responsePayload[finalSubmittedKey] = true

                      await persistPageSubmission({
                        page: currentPage,
                        elapsedSeconds,
                        responsePayload,
                      })

                      await saveResponse(finalSubmittedKey, true)
                    })()
                  }}
                />
              ) : null}

              {finalSubmitted ? <StudyNavigation /> : null}
            </Stack>
          </Paper>
        </div>
      </div>
    </Stack>
  )
}
