import { usePageElapsedTime } from './usePageElapsedTime'

export function useTaskElapsedTime(taskId: string | undefined) {
  return usePageElapsedTime(taskId)
}
