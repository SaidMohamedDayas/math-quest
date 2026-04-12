import { useEffect, useReducer } from 'react'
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

function createInitialState(storageKey) {
  return {
    storageKey,
    highScore: readStoredHighScore(storageKey),
    isNewHighScore: false,
  }
}

function highScoreReducer(state, action) {
  if (action.type === 'SYNC_MODE') {
    if (state.storageKey === action.storageKey) {
      return state
    }

    return {
      storageKey: action.storageKey,
      highScore: action.highScore,
      isNewHighScore: false,
    }
  }

  if (action.type === 'REGISTER_NEW_HIGH_SCORE') {
    if (action.score <= state.highScore && !state.isNewHighScore) {
      return state
    }

    return {
      ...state,
      highScore: Math.max(state.highScore, action.score),
      isNewHighScore: true,
    }
  }

  if (action.type === 'CLEAR_NEW_HIGH_SCORE') {
    if (!state.isNewHighScore) {
      return state
    }

    return {
      ...state,
      isNewHighScore: false,
    }
  }

  return state
}

function useHighScore({ modeId, score = 0, isGameOver = false }) {
  const storageKey = buildHighScoreKey(modeId)
  const [state, dispatch] = useReducer(
    highScoreReducer,
    storageKey,
    createInitialState,
  )
  const normalizedScore = normalizeScore(score)
  const hasPendingNewHighScore =
    isGameOver && normalizedScore > state.highScore

  useEffect(() => {
    dispatch({
      type: 'SYNC_MODE',
      storageKey,
      highScore: readStoredHighScore(storageKey),
    })
  }, [storageKey])

  useEffect(() => {
    if (!isGameOver) {
      dispatch({ type: 'CLEAR_NEW_HIGH_SCORE' })
    }
  }, [isGameOver])

  useEffect(() => {
    if (!hasPendingNewHighScore) {
      return
    }

    writeStoredHighScore(storageKey, normalizedScore)
    dispatch({ type: 'REGISTER_NEW_HIGH_SCORE', score: normalizedScore })
  }, [hasPendingNewHighScore, normalizedScore, storageKey])

  return {
    highScore: isGameOver
      ? Math.max(state.highScore, normalizedScore)
      : state.highScore,
    isNewHighScore: state.isNewHighScore || hasPendingNewHighScore,
  }
}

export default useHighScore
