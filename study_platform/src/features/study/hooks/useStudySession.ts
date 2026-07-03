import { useMemo } from 'react'
import { readProlificIdentifiers } from '../lib/prolific'

export function useStudySession() {
  const ids = useMemo(() => {
    if (typeof window === 'undefined') {
      return {
        prolificPid: null,
        sessionId: null,
        studyId: null,
      }
    }

    return readProlificIdentifiers(window.location.search)
  }, [])

  return {
    ids,
    hasRequiredProlificIds: Boolean(ids.prolificPid && ids.sessionId && ids.studyId),
  }
}
