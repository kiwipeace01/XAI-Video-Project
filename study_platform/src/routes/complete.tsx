import { Code, Paper, SimpleGrid, Stack, Text, Textarea, Title } from '@mantine/core'
import { useEffect } from 'react'
import { useCompletionCode } from '../features/study/hooks/useCompletionCode'
import { useStudyPersistence } from '../features/study/hooks/useStudyPersistence'
import { useStudyResponses } from '../features/study/hooks/useStudyResponses'
import { useStudySession } from '../features/study/hooks/useStudySession'

export function CompleteRoute() {
  const { ids } = useStudySession()
  const { responses, saveResponse } = useStudyResponses()
  const completionCode = useCompletionCode()
  const { persistCompletion } = useStudyPersistence({ ids })
  const additionalComments =
    typeof responses['completion-comments'] === 'string' ? responses['completion-comments'] : ''

  useEffect(() => {
    if (!completionCode) {
      return
    }

    void persistCompletion({
      completionCode,
      additionalComments,
    })
  }, [additionalComments, completionCode, persistCompletion])

  return (
    <Stack gap="lg">
      <Paper withBorder radius="md" p="xl">
        <Stack gap="md">
          <Title order={2}>Thank you</Title>
          <Text c="dimmed">
            Your responses have been recorded. Use the code below for your Prolific submission.
          </Text>
          <Paper withBorder radius="md" p="lg" bg="gray.0">
            <Stack gap="xs">
              <Text size="sm" c="dimmed">
                Prolific completion code
              </Text>
              <Code fz="lg">{completionCode || 'Generating...'}</Code>
            </Stack>
          </Paper>
          <SimpleGrid cols={{ base: 1, sm: 3 }}>
            <Paper withBorder radius="md" p="md">
              <Text size="sm" c="dimmed">
                PROLIFIC_PID
              </Text>
              <Text fw={600} mt={4}>
                {ids.prolificPid ?? 'Missing'}
              </Text>
            </Paper>
            <Paper withBorder radius="md" p="md">
              <Text size="sm" c="dimmed">
                SESSION_ID
              </Text>
              <Text fw={600} mt={4}>
                {ids.sessionId ?? 'Missing'}
              </Text>
            </Paper>
            <Paper withBorder radius="md" p="md">
              <Text size="sm" c="dimmed">
                STUDY_ID
              </Text>
              <Text fw={600} mt={4}>
                {ids.studyId ?? 'Missing'}
              </Text>
            </Paper>
          </SimpleGrid>
          <div>
            <Title order={3}>Additional comments</Title>
            <Textarea
              mt="sm"
              minRows={4}
              placeholder="Optional comments"
              value={additionalComments}
              onChange={(event) => void saveResponse('completion-comments', event.currentTarget.value)}
            />
          </div>
          <Text c="dimmed" size="sm">
            You may now return to Prolific and submit the completion code.
          </Text>
        </Stack>
      </Paper>
    </Stack>
  )
}
