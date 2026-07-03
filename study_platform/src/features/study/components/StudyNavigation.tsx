import { Button, Group } from '@mantine/core'
import { Link } from '@tanstack/react-router'
import { useCurrentStudyPage } from '../hooks/useCurrentStudyPage'

interface StudyNavigationProps {
  nextDisabled?: boolean
  nextLabel?: string
  onNextClick?: () => void
}

export function StudyNavigation({
  nextDisabled,
  nextLabel = 'Continue',
  onNextClick,
}: StudyNavigationProps) {
  const { previousPage, nextPage } = useCurrentStudyPage()

  if (!previousPage && !nextPage) {
    return null
  }

  return (
    <Group justify="space-between">
      <div>
        {previousPage ? (
          <Button component={Link} to={previousPage.path} variant="default">
            Back
          </Button>
        ) : null}
      </div>

      <div>
        {nextPage ? (
          onNextClick ? (
            <Button onClick={onNextClick} disabled={nextDisabled}>
              {nextLabel}
            </Button>
          ) : (
            <Button component={Link} to={nextPage.path} disabled={nextDisabled}>
              {nextLabel}
            </Button>
          )
        ) : null}
      </div>
    </Group>
  )
}
