import { useCallback, useState } from 'react'
import { saveStudyPageSubmission, submitStudySession } from '../lib/api'
import { isSupabaseConfigured } from '../lib/supabaseClient'
import type { StudyPage } from '../types/study'

interface UseStudyPersistenceParams {
  ids: {
    prolificPid: string | null
    sessionId: string | null
    studyId: string | null
  }
}

export function useStudyPersistence({ ids }: UseStudyPersistenceParams) {
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState<string | null>(null)

  const persistPageSubmission = useCallback(
    async ({
      page,
      elapsedSeconds,
      responsePayload,
    }: {
      page: StudyPage
      elapsedSeconds: number
      responsePayload: Record<string, unknown>
    }) => {
      if (!isSupabaseConfigured()) {
        return
      }

      setIsSaving(true)
      setSaveError(null)

      try {
        await saveStudyPageSubmission({
          ids,
          page,
          elapsedSeconds,
          responsePayload,
        })
      } catch (error) {
        setSaveError(error instanceof Error ? error.message : 'Failed to save to Supabase.')
        throw error
      } finally {
        setIsSaving(false)
      }
    },
    [ids],
  )

  const persistCompletion = useCallback(
    async ({
      completionCode,
      additionalComments,
    }: {
      completionCode: string
      additionalComments: string
    }) => {
      if (!isSupabaseConfigured()) {
        return
      }

      setIsSaving(true)
      setSaveError(null)

      try {
        await submitStudySession(ids, completionCode, additionalComments)
      } catch (error) {
        setSaveError(error instanceof Error ? error.message : 'Failed to save completion state.')
        throw error
      } finally {
        setIsSaving(false)
      }
    },
    [ids],
  )

  return {
    isSaving,
    saveError,
    persistPageSubmission,
    persistCompletion,
    isConfigured: isSupabaseConfigured(),
  }
}
