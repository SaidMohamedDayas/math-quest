import { useEffect, useState } from 'react'
import { buildHighScoreKey } from '../utils/gameHelpers.js'

function readStoredHighScore(storageKey) {
  if (typeof window === 'undefined') {
    return 0
  }

  const storedValue = window.localStorage.getItem(storageKey)
  const parsedValue = Number(storedValue)

  return Number.isNaN(parsedValue) ? 0 : parsedValue
}

function useHighScore(modeId, score = 0) {
  const storageKey = buildHighScoreKey(modeId)
  const [highScore, setHighScore] = useState(() =>
    readStoredHighScore(storageKey),
  )

  useEffect(() => {
    setHighScore(readStoredHighScore(storageKey))
  }, [storageKey])

  useEffect(() => {
    if (typeof window === 'undefined' || score <= highScore) {
      return
    }

    window.localStorage.setItem(storageKey, String(score))
    setHighScore(score)
  }, [highScore, score, storageKey])

  return { highScore }
}

export default useHighScore
