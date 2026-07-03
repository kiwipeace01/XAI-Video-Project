import { useEffect, useMemo, useState } from 'react'
import { readStoredString, writeStoredString } from '../lib/storage'

function formatElapsedTime(totalSeconds: number) {
  const minutes = Math.floor(totalSeconds / 60)
  const seconds = totalSeconds % 60

  return `${minutes}:${seconds.toString().padStart(2, '0')}`
}

export function usePageElapsedTime(pageId: string | undefined) {
  const storageKey = pageId ? `study-page-start:${pageId}` : null
  const [elapsedSeconds, setElapsedSeconds] = useState(0)

  useEffect(() => {
    if (!storageKey) {
      setElapsedSeconds(0)
      return
    }

    const existingStart = readStoredString(storageKey)
    const startTime = existingStart ? Number(existingStart) : Date.now()

    if (!existingStart) {
      writeStoredString(storageKey, `${startTime}`)
    }

    const updateElapsed = () => {
      setElapsedSeconds(Math.max(0, Math.floor((Date.now() - startTime) / 1000)))
    }

    updateElapsed()

    const intervalId = window.setInterval(updateElapsed, 1000)

    return () => {
      window.clearInterval(intervalId)
    }
  }, [storageKey])

  return useMemo(
    () => ({
      elapsedSeconds,
      formattedElapsed: formatElapsedTime(elapsedSeconds),
    }),
    [elapsedSeconds],
  )
}
