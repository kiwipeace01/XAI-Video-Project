import { Progress } from '@mantine/core'
import type { StudySection } from '../config/studyFlow'

interface SectionProgressProps {
  sections: StudySection[]
  currentSectionIndex: number
}

export function SectionProgress({
  sections,
  currentSectionIndex,
}: SectionProgressProps) {
  const sectionWidth = 100 / sections.length

  return (
    <Progress.Root size={24} radius="xl" className="section-progress" aria-label="Study progress">
        {sections.map((section, index) => {
          const state =
            index < currentSectionIndex
              ? 'complete'
              : index === currentSectionIndex
                ? 'active'
                : 'upcoming'

          return (
            <Progress.Section
              key={section.id}
              value={sectionWidth}
              className="section-progress__section"
              data-state={state}
            >
              <Progress.Label className="section-progress__label">
                {section.shortTitle}
              </Progress.Label>
            </Progress.Section>
          )
        })}
      </Progress.Root>
  )
}
