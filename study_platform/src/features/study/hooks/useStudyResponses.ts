import { useCallback } from 'react'
import useSWR from 'swr'
import { readDraftResponses, writeDraftResponses } from '../lib/storage'
import type { StudyResponses } from '../types/study'

const RESPONSE_KEY = 'study-response-draft'

async function loadDraftResponses() {
  return readDraftResponses()
}

export function useStudyResponses() {
  const { data, mutate } = useSWR<StudyResponses>(RESPONSE_KEY, loadDraftResponses, {
    fallbackData: {},
  })

  const responses = data ?? {}

  const saveResponse = useCallback(
    async (questionId: string, value: StudyResponses[string]) => {
      const nextResponses = {
        ...responses,
        [questionId]: value,
      }

      writeDraftResponses(nextResponses)

      await mutate(nextResponses, {
        revalidate: false,
        populateCache: true,
      })
    },
    [mutate, responses],
  )

  return {
    responses,
    saveResponse,
  }
}
