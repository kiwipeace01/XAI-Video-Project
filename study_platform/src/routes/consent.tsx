import { Stack } from '@mantine/core'
import { ConsentChecklist } from '../features/study/components/ConsentChecklist'

export function ConsentRoute() {
  return (
    <Stack gap="lg">
      <ConsentChecklist />
    </Stack>
  )
}
