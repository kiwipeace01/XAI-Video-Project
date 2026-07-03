import { Text } from '@mantine/core'
import { useTaskElapsedTime } from '../hooks/useTaskElapsedTime'

interface TaskElapsedTimerProps {
  taskId: string
}

export function TaskElapsedTimer({ taskId }: TaskElapsedTimerProps) {
  const { formattedElapsed } = useTaskElapsedTime(taskId)

  return (
    <Text size="sm" fw={600} c="dimmed">
      {formattedElapsed}
    </Text>
  )
}
