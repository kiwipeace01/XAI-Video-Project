import { Button, Paper, Slider, Stack, Text } from '@mantine/core'

interface ConfidenceCardProps {
  title: string
  value: number
  disabled?: boolean
  buttonLabel: string
  buttonDisabled?: boolean
  onChange: (value: number) => void
  onSubmit: () => void
}

function getYesNoSliderLabel(value: number) {
  return `${value}%`
}

export function ConfidenceCard({
  title,
  value,
  disabled,
  buttonLabel,
  buttonDisabled,
  onChange,
  onSubmit,
}: ConfidenceCardProps) {
  return (
    <Paper withBorder p="lg">
      <Stack gap="md">
        <Stack gap={2}>
          <Text size="sm" fw={600} c="dimmed">
            {title}
          </Text>
          <Text className="confidence-card__value">{value}%</Text>
        </Stack>
        <div className="slider-block">
          <Slider
            value={value}
            onChange={onChange}
            min={0}
            max={100}
            step={1}
            disabled={disabled}
            label={getYesNoSliderLabel}
            marks={[
              { value: 0, label: 'No, 0%' },
              { value: 100, label: 'Yes, 100%' },
            ]}
            size="md"
            color="blue"
          />
        </div>
        <Button fullWidth onClick={onSubmit} disabled={buttonDisabled}>
          {buttonLabel}
        </Button>
      </Stack>
    </Paper>
  )
}
