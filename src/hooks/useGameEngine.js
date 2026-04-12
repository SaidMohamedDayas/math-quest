import { useState } from 'react'
import { gameModes } from '../data/gameModes.js'
import { getModeById, getQuestionCountForMode } from '../utils/gameHelpers.js'
import { generateQuestion } from '../utils/questionGenerator.js'

const fallbackModeId = gameModes[0]?.id ?? 'classic'

function getFreshQuestion(modeId, questionIndex) {
  const mode = getModeById(gameModes, modeId)

  return generateQuestion(mode, questionIndex)
}

function useGameEngine() {
  const [modeId, setModeId] = useState(fallbackModeId)
  const [questionIndex, setQuestionIndex] = useState(0)
  const [score, setScore] = useState(0)
  const [isGameOver, setIsGameOver] = useState(false)
  const [question, setQuestion] = useState(() =>
    getFreshQuestion(fallbackModeId, 0),
  )

  const currentMode = getModeById(gameModes, modeId)
  const totalQuestions = getQuestionCountForMode(currentMode)

  function resetGame(nextModeId = modeId) {
    const resolvedMode = getModeById(gameModes, nextModeId)

    setModeId(resolvedMode.id)
    setQuestionIndex(0)
    setScore(0)
    setIsGameOver(false)
    setQuestion(generateQuestion(resolvedMode, 0))
  }

  function selectMode(nextModeId) {
    if (nextModeId === modeId) {
      return
    }

    resetGame(nextModeId)
  }

  function advanceRound() {
    const nextIndex = questionIndex + 1
    const nextScore = score + currentMode.pointsPerRound

    setScore(nextScore)

    if (nextIndex >= totalQuestions) {
      setIsGameOver(true)
      return
    }

    setQuestionIndex(nextIndex)
    setQuestion(generateQuestion(currentMode, nextIndex))
  }

  function restartGame() {
    resetGame()
  }

  return {
    currentMode,
    isGameOver,
    modeId,
    modes: gameModes,
    question,
    questionIndex,
    score,
    totalQuestions,
    selectMode,
    advanceRound,
    restartGame,
  }
}

export default useGameEngine
