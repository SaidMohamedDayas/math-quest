import { useEffect, useReducer } from 'react'
import { gameModes } from '../data/gameModes.js'
import { getLevel, getModeById } from '../utils/gameHelpers.js'
import { buildQuestion } from '../utils/questionGenerator.js'

const fallbackModeId = gameModes[0]?.id ?? 'classic'
const ANSWER_LOCK_DURATION = 900
const SCORE_PER_CORRECT = 10

function isTimedMode(mode) {
  return mode.id === 'timed' && Number.isFinite(mode.totalTime)
}

function isSurvivalMode(mode) {
  return mode.id === 'survival' && Number.isFinite(mode.perQuestionTimer)
}

function getInitialGlobalTime(mode) {
  return isTimedMode(mode) ? mode.totalTime : null
}

function getInitialQuestionTime(mode) {
  return isSurvivalMode(mode) ? mode.perQuestionTimer : null
}

function createIdleState(modeKey = fallbackModeId, bestScores = {}) {
  const mode = getModeById(gameModes, modeKey)

  return {
    modeId: mode.id,
    status: 'idle',
    score: 0,
    lives: mode.initialLives,
    question: null,
    questionNumber: 0,
    selectedAnswer: null,
    feedback: null,
    isAnswerLocked: false,
    globalTimeLeft: getInitialGlobalTime(mode),
    questionTimeLeft: getInitialQuestionTime(mode),
    endReason: null,
    bestScores,
  }
}

function createPlayingState(modeKey = fallbackModeId, bestScores = {}) {
  const mode = getModeById(gameModes, modeKey)

  return {
    ...createIdleState(mode.id, bestScores),
    status: 'playing',
    question: buildQuestion(mode.id, 0),
    questionNumber: 1,
  }
}

function buildFeedback({ isCorrect, timedOut, answer }) {
  if (timedOut) {
    return {
      type: 'warning',
      message: `Temps ecoule. La bonne reponse etait ${answer}.`,
    }
  }

  if (isCorrect) {
    return {
      type: 'success',
      message: 'Bonne reponse.',
    }
  }

  return {
    type: 'error',
    message: `Mauvaise reponse. La bonne reponse etait ${answer}.`,
  }
}

function resolveAnsweredState(state, { value = null, timedOut = false }) {
  if (
    state.status !== 'playing' ||
    state.isAnswerLocked ||
    !state.question
  ) {
    return state
  }

  const isCorrect = !timedOut && value === state.question.answer
  const nextLives = isCorrect ? state.lives : Math.max(0, state.lives - 1)
  const nextScore = isCorrect ? state.score + SCORE_PER_CORRECT : state.score
  const currentBestScore = state.bestScores[state.modeId] ?? 0
  const feedback = buildFeedback({
    isCorrect,
    timedOut,
    answer: state.question.answer,
  })
  const nextBestScores =
    nextScore > currentBestScore
      ? {
          ...state.bestScores,
          [state.modeId]: nextScore,
        }
      : state.bestScores

  const nextState = {
    ...state,
    score: nextScore,
    lives: nextLives,
    bestScores: nextBestScores,
    selectedAnswer: value,
    feedback,
    isAnswerLocked: true,
    questionTimeLeft: timedOut ? 0 : state.questionTimeLeft,
  }

  if (nextLives === 0) {
    return {
      ...nextState,
      status: 'game-over',
      endReason: 'lives',
      questionTimeLeft: null,
    }
  }

  return nextState
}

function buildNextQuestionState(state) {
  if (state.status !== 'playing' || !state.isAnswerLocked) {
    return state
  }

  const mode = getModeById(gameModes, state.modeId)

  return {
    ...state,
    question: buildQuestion(mode.id, state.score),
    questionNumber: state.questionNumber + 1,
    selectedAnswer: null,
    feedback: null,
    isAnswerLocked: false,
    questionTimeLeft: getInitialQuestionTime(mode),
  }
}

function tickGlobalTimerState(state) {
  if (state.status !== 'playing') {
    return state
  }

  const mode = getModeById(gameModes, state.modeId)

  if (!isTimedMode(mode) || state.globalTimeLeft === null) {
    return state
  }

  const nextGlobalTime = Math.max(0, state.globalTimeLeft - 1)

  if (nextGlobalTime > 0) {
    return {
      ...state,
      globalTimeLeft: nextGlobalTime,
    }
  }

  return {
    ...state,
    status: 'game-over',
    endReason: 'global-time',
    globalTimeLeft: 0,
    questionTimeLeft: null,
    isAnswerLocked: true,
    feedback: {
      type: 'warning',
      message: 'Le temps global est ecoule.',
    },
  }
}

function tickQuestionTimerState(state) {
  if (state.status !== 'playing' || state.isAnswerLocked) {
    return state
  }

  const mode = getModeById(gameModes, state.modeId)

  if (!isSurvivalMode(mode) || state.questionTimeLeft === null) {
    return state
  }

  const nextQuestionTime = Math.max(0, state.questionTimeLeft - 1)

  if (nextQuestionTime > 0) {
    return {
      ...state,
      questionTimeLeft: nextQuestionTime,
    }
  }

  return resolveAnsweredState(
    {
      ...state,
      questionTimeLeft: 0,
    },
    { timedOut: true },
  )
}

function gameEngineReducer(state, action) {
  if (action.type === 'START_GAME') {
    return createPlayingState(action.modeKey ?? state.modeId, state.bestScores)
  }

  if (action.type === 'LEAVE_GAME') {
    return createIdleState(state.modeId, state.bestScores)
  }

  if (action.type === 'HANDLE_ANSWER') {
    return resolveAnsweredState(state, { value: action.value })
  }

  if (action.type === 'ADVANCE_QUESTION') {
    return buildNextQuestionState(state)
  }

  if (action.type === 'TICK_GLOBAL_TIMER') {
    return tickGlobalTimerState(state)
  }

  if (action.type === 'TICK_QUESTION_TIMER') {
    return tickQuestionTimerState(state)
  }

  return state
}

function useGameEngine() {
  const [state, dispatch] = useReducer(
    gameEngineReducer,
    fallbackModeId,
    createIdleState,
  )

  const currentMode = getModeById(gameModes, state.modeId)
  const level = getLevel(state.score)
  const isIdle = state.status === 'idle'
  const isPlaying = state.status === 'playing'
  const isGameOver = state.status === 'game-over'

  useEffect(() => {
    if (!isPlaying || !isTimedMode(currentMode) || state.globalTimeLeft === null) {
      return undefined
    }

    const timerId = window.setTimeout(() => {
      dispatch({ type: 'TICK_GLOBAL_TIMER' })
    }, 1000)

    return () => window.clearTimeout(timerId)
  }, [currentMode, isPlaying, state.globalTimeLeft])

  useEffect(() => {
    if (
      !isPlaying ||
      !isSurvivalMode(currentMode) ||
      state.isAnswerLocked ||
      state.questionTimeLeft === null
    ) {
      return undefined
    }

    const timerId = window.setTimeout(() => {
      dispatch({ type: 'TICK_QUESTION_TIMER' })
    }, 1000)

    return () => window.clearTimeout(timerId)
  }, [currentMode, isPlaying, state.isAnswerLocked, state.questionTimeLeft])

  useEffect(() => {
    if (!isPlaying || !state.isAnswerLocked) {
      return undefined
    }

    const timerId = window.setTimeout(() => {
      dispatch({ type: 'ADVANCE_QUESTION' })
    }, ANSWER_LOCK_DURATION)

    return () => window.clearTimeout(timerId)
  }, [isPlaying, state.isAnswerLocked])

  function startGame(modeKey) {
    dispatch({ type: 'START_GAME', modeKey })
  }

  function leaveGame() {
    dispatch({ type: 'LEAVE_GAME' })
  }

  function handleAnswer(value) {
    dispatch({ type: 'HANDLE_ANSWER', value })
  }

  function restartGame() {
    dispatch({ type: 'START_GAME', modeKey: state.modeId })
  }

  return {
    modes: gameModes,
    modeId: state.modeId,
    currentMode,
    status: state.status,
    isIdle,
    isPlaying,
    isGameOver,
    score: state.score,
    lives: state.lives,
    bestScore: state.bestScores[state.modeId] ?? 0,
    question: state.question,
    questionNumber: state.questionNumber,
    selectedAnswer: state.selectedAnswer,
    feedback: state.feedback,
    isAnswerLocked: state.isAnswerLocked,
    level,
    globalTimeLeft: state.globalTimeLeft,
    questionTimeLeft: state.questionTimeLeft,
    endReason: state.endReason,
    canAnswer: isPlaying && !state.isAnswerLocked && Boolean(state.question),
    startGame,
    leaveGame,
    handleAnswer,
    restartGame,
  }
}

export default useGameEngine
