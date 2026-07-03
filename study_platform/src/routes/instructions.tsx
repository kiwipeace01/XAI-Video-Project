import { List, Paper, Stack, Text, ThemeIcon, Title } from '@mantine/core'
import { IconProgressCheck } from '@tabler/icons-react'
import { StudyNavigation } from '../features/study/components/StudyNavigation'

export function InstructionsRoute() {
  return (
    <Stack gap="lg">
      <Paper withBorder radius="md" p="xl">
        <Stack gap="md">
          <div>
            <Title order={2}>Participant instructions</Title>
            <Text c="dimmed" mt={4}>

            </Text>
          </div>
          <List
            spacing="sm"
            icon={
              <ThemeIcon size={20} radius="xl" color="blue" variant="light">
                <IconProgressCheck size={14} />
              </ThemeIcon>
            }
          >

          </List>
        </Stack>
      </Paper>

      <StudyNavigation />
    </Stack>
  )
}
