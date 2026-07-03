import { Button, Paper, SimpleGrid, Stack, Text } from '@mantine/core'
import type { StudyQuestion, StudyResponses } from '../types/study'

interface LikertScaleFieldProps {
  question: StudyQuestion
  value: StudyResponses[string] | undefined
  onChange: (value: string) => void
}

export function LikertScaleField({
  question,
  value,
  onChange,
}: LikertScaleFieldProps) {
  const selectedValue = typeof value === 'string' ? value : null

  return (
    <Stack gap="sm">
      <div>
        <Text className="task-section-title">{question.label}</Text>
        {question.helpText ? (
          <Text size="sm" c="dimmed" mt={4}>
            {question.helpText}
          </Text>
        ) : null}
      </div>

      <SimpleGrid cols={{ base: 1, sm: 5 }} spacing="sm">
        {(question.options ?? []).map((option) => {
          const isSelected = selectedValue === option.value

          return (
            <Paper
              key={option.value}
              withBorder
              p="sm"
              className="likert-option"
              data-selected={isSelected}
            >
              <Button
                fullWidth
                variant={isSelected ? 'filled' : 'light'}
                color="blue"
                onClick={() => onChange(option.value)}
                className="likert-option__button"
              >
                {option.label}
              </Button>
              <Text size="xs" c={isSelected ? 'blue.9' : 'dimmed'} mt="sm">
                {option.description}
              </Text>
            </Paper>
          )
        })}
      </SimpleGrid>
    </Stack>
  )
}
