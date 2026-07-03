import {
  Checkbox,
  MultiSelect,
  Paper,
  Select,
  Stack,
  Text,
  Textarea,
  TextInput,
  Title,
} from '@mantine/core'
import type { StudyQuestion, StudyResponses } from '../types/study'
import { LikertScaleField } from './LikertScaleField'

interface QuestionRendererProps {
  question: StudyQuestion
  value: StudyResponses[string] | undefined
  onChange: (value: StudyResponses[string]) => void
}

export function QuestionRenderer({
  question,
  value,
  onChange,
}: QuestionRendererProps) {
  const options =
    question.options?.map((option) => ({
      value: option.value,
      label: option.label,
    })) ?? []

  return (
    <Paper withBorder radius="md" p="xl">
      <Stack gap="md">
        {question.kind !== 'likert' ? (
          <div>
            <Title order={2}>{question.label}</Title>
            {question.helpText ? (
              <Text c="dimmed" mt={4}>
                {question.helpText}
              </Text>
            ) : null}
          </div>
        ) : null}

        {question.kind === 'text' ? (
          <TextInput
            value={typeof value === 'string' ? value : ''}
            onChange={(event) => onChange(event.currentTarget.value)}
            placeholder="Enter response"
          />
        ) : null}

        {question.kind === 'textarea' ? (
          <Textarea
            value={typeof value === 'string' ? value : ''}
            onChange={(event) => onChange(event.currentTarget.value)}
            placeholder="Enter response"
            minRows={4}
          />
        ) : null}

        {question.kind === 'singleSelect' ? (
          <Select
            data={options}
            value={typeof value === 'string' ? value : null}
            onChange={(nextValue) => onChange(nextValue ?? '')}
            placeholder="Select one"
          />
        ) : null}

        {question.kind === 'multiSelect' ? (
          <MultiSelect
            data={options}
            value={Array.isArray(value) ? value : []}
            onChange={(nextValue) => onChange(nextValue)}
            placeholder="Select one or more"
          />
        ) : null}

        {question.kind === 'boolean' ? (
          <Checkbox
            checked={value === true}
            onChange={(event) => onChange(event.currentTarget.checked)}
            label="Selected"
          />
        ) : null}

        {question.kind === 'likert' ? (
          <LikertScaleField
            question={question}
            value={value}
            onChange={(nextValue) => onChange(nextValue)}
          />
        ) : null}
      </Stack>
    </Paper>
  )
}
