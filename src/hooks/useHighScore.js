import { useEffect, useState } from 'react'
import { buildHighScoreKey } from '../utils/gameHelpers.js'

function normalizeScore(value) {
  const parsedValue = Number(value)

  if (!Number.isFinite(parsedValue) || parsedValue < 0) {
    return 0
  }

  return Math.floor(parsedValue)
}

function readStoredHighScore(storageKey) {
  if (typeof window === 'undefined') {
    return 0
  }

  try {
    const storedValue = window.localStorage.getItem(storageKey)

    return normalizeScore(storedValue)
  } catch {
    return 0
  }
}

function writeStoredHighScore(storageKey, score) {
  if (typeof window === 'undefined') {
    return false
  }

  try {
    window.localStorage.setItem(storageKey, String(normalizeScore(score)))
    return true
  } catch {
    return false
  }
}

function useHighScore({ modeId, score = 0, isGameOver = false }) {
  const storageKey = buildHighScoreKey(modeId)
  const [highScore, setHighScore] = useState(() =>
    readStoredHighScore(storageKey),
  )
  const normalizedScore = normalizeScore(score)
  const resolvedHighScore = isGameOver
    ? Math.max(highScore, normalizedScore)
    : highScore

  useEffect(() => {
    setHighScore(readStoredHighScore(storageKey))
  }, [storageKey])

  useEffect(() => {
    if (!isGameOver) {
      return
    }

    if (normalizedScore <= highScore) {
      return
    }

    writeStoredHighScore(storageKey, normalizedScore)
    setHighScore(normalizedScore)
  }, [highScore, isGameOver, normalizedScore, storageKey])

  return { highScore: resolvedHighScore }
}

export default useHighScore
