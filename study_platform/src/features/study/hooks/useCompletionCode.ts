import { useEffect, useState } from 'react'
import { readStoredString, writeStoredString } from '../lib/storage'

const COMPLETION_CODE_KEY = 'study-completion-code'

function generateCompletionCode() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const bytes = crypto.getRandomValues(new Uint8Array(10))

  return Array.from(bytes, (byte) => alphabet[byte % alphabet.length]).join('')
}

export function useCompletionCode() {
  const [completionCode, setCompletionCode] = useState('')

  useEffect(() => {
    const existingCode = readStoredString(COMPLETION_CODE_KEY)

    if (existingCode) {
      setCompletionCode(existingCode)
      return
    }

    const nextCode = generateCompletionCode()
    writeStoredString(COMPLETION_CODE_KEY, nextCode)
    setCompletionCode(nextCode)
  }, [])

  return completionCode
}
