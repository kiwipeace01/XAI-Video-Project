import type { ReactNode } from 'react'
import {
  AppShell,
  Box,
  Group,
  Paper,
  Stack,
  Title,
} from '@mantine/core'
import { TaskElapsedTimer } from './TaskElapsedTimer'
import { SectionProgress } from './SectionProgress'
import { useCurrentStudyPage } from '../hooks/useCurrentStudyPage'

interface StudyLayoutProps {
  children: ReactNode
}

export function StudyLayout({ children }: StudyLayoutProps) {
  const { currentPage, currentSectionIndex, sections } = useCurrentStudyPage()

  return (
    <AppShell padding="lg">
      <AppShell.Main>
        <Paper
          radius={0}
          px="lg"
          py="xs"
          style={{
            background: '#f4f9ff',
            borderBottom: '1px solid #cfe0f5',
          }}
        >
          <Box>
            <Stack gap="sm">
              <Group justify="space-between" align="center">
                <Title order={3} ta="left">
                  {currentPage.title}
                </Title>
                {currentPage.kind === 'videoTask' ? (
                  <TaskElapsedTimer taskId={currentPage.id} />
                ) : null}
              </Group>
              <SectionProgress
                sections={sections}
                currentSectionIndex={currentSectionIndex}
              />
            </Stack>
          </Box>
        </Paper>
        <Box py="md">
          <Stack gap="lg">
            {children}
          </Stack>
        </Box>
      </AppShell.Main>
    </AppShell>
  )
}
