import { useMemo } from 'react'
import { useRouterState } from '@tanstack/react-router'
import {
  getNextStudyPage,
  getPreviousStudyPage,
  getStudySectionByPage,
  getStudySectionIdForPage,
  getStudyPageByPath,
  studySections,
  studyPages,
} from '../config/studyFlow'

export function useCurrentStudyPage() {
  const pathname = useRouterState({
    select: (state) => state.location.pathname,
  })

  return useMemo(() => {
    const currentPage = getStudyPageByPath(pathname) ?? studyPages[0]
    const currentIndex = studyPages.findIndex((page) => page.id === currentPage.id)
    const previousPage = getPreviousStudyPage(currentPage.path)
    const nextPage = getNextStudyPage(currentPage.path)
    const currentStep = currentIndex + 1
    const totalSteps = studyPages.length
    const percent = Math.round((currentStep / totalSteps) * 100)
    const currentSection = getStudySectionByPage(currentPage)
    const currentSectionIndex = studySections.findIndex(
      (section) => section.id === getStudySectionIdForPage(currentPage),
    )
    const totalSections = studySections.length

    return {
      pathname,
      currentPage,
      currentIndex,
      currentStep,
      totalSteps,
      percent,
      currentSection,
      currentSectionIndex,
      totalSections,
      sections: studySections,
      previousPage,
      nextPage,
    }
  }, [pathname])
}
