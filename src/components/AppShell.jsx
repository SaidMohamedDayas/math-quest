import { useEffect, useEffectEvent, useRef } from 'react'
import { motion } from 'motion/react'
import AnimatedBackground from './AnimatedBackground.jsx'
import GameBoard from './GameBoard.jsx'
import ModeSelector from './ModeSelector.jsx'
import ScorePanel from './ScorePanel.jsx'
import SoundToggle from './SoundToggle.jsx'
import ThemeSelector from './ThemeSelector.jsx'
import useGameEngine from '../hooks/useGameEngine.js'
import useHighScore from '../hooks/useHighScore.js'
import useSound from '../hooks/useSound.js'
import useTheme from '../hooks/useTheme.js'

const MotionHeader = motion.header

function AppShell() {
  const {
    currentMode,
    endReason,
    feedback,
    globalTimeLeft,
    handleAnswer,
    isAnswerLocked,
    isIdle,
    level,
    lives,
    modes,
    question,
    questionNumber,
    questionTimeLeft,
    score,
    selectedAnswer,
    startGame,
    status,
    modeId,
    leaveGame,
    restartGame,
  } = useGameEngine()
  const { highScore, isNewHighScore } = useHighScore({
    modeId,
    score,
    isGameOver: status === 'game-over',
  })
  const { isSoundEnabled, toggleSound, unlockAudio, playSound } = useSound()
  const { themeMode, effectiveTheme, setThemeMode } = useTheme()
  const previousStatusRef = useRef(status)
  const previousFeedbackKeyRef = useRef(null)

  const emitSound = useEffectEvent((soundKey) => {
    void playSound(soundKey)
  })

  useEffect(() => {
    const previousStatus = previousStatusRef.current

    if (status === 'playing' && previousStatus !== 'playing') {
      emitSound('start')
    }

    if (status === 'game-over' && previousStatus !== 'game-over') {
      emitSound('gameOver')
    }

    previousStatusRef.current = status
  }, [status])

  useEffect(() => {
    const feedbackKey = feedback ? `${feedback.type}:${feedback.message}` : null

    if (!feedbackKey) {
      previousFeedbackKeyRef.current = null
      return
    }

    if (previousFeedbackKeyRef.current === feedbackKey) {
      return
    }

    if (status === 'playing') {
      emitSound(feedback.type === 'success' ? 'correct' : 'wrong')
    }

    previousFeedbackKeyRef.current = feedbackKey
  }, [feedback, status])

  function handleStartGame(modeKey) {
    void unlockAudio()
    startGame(modeKey)
  }

  function handleAnswerSelection(value) {
    void unlockAudio()
    handleAnswer(value)
  }

  function handleRestartGame() {
    void unlockAudio()
    restartGame()
  }

  return (
    <main className="app-shell" aria-label="Application Math Quest">
      <AnimatedBackground />

      <div className="app-shell__content">
        <MotionHeader
          className="panel app-shell__header"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <div className="app-shell__intro">
            <p className="eyebrow">Math Quest</p>
            <h1>Math Quest</h1>
            <p className="app-shell__lede">
              {isIdle
                ? 'Choisis un mode pour lancer une partie claire, rapide et lisible. Chaque mode change le rythme, les vies et le chrono.'
                : `Mode ${currentMode.label} en cours. Reponds, surveille tes vies et garde un oeil sur les timers pour aller chercher un meilleur score.`}
            </p>
          </div>

          <div className="app-shell__actions">
            <span className="chip chip--accent">{currentMode.label}</span>
            <ThemeSelector
              value={themeMode}
              effectiveTheme={effectiveTheme}
              onChange={setThemeMode}
            />
            <SoundToggle
              isEnabled={isSoundEnabled}
              onToggle={toggleSound}
            />
            {!isIdle ? (
              <button
                type="button"
                className="action-button action-button--ghost"
                aria-label={`Quitter la partie en cours du mode ${currentMode.label}`}
                onClick={leaveGame}
              >
                Quitter
              </button>
            ) : null}
          </div>
        </MotionHeader>

        <ModeSelector
          modes={modes}
          selectedModeId={modeId}
          onSelect={handleStartGame}
        />

        <ScorePanel
          modeLabel={currentMode.label}
          score={score}
          lives={lives}
          level={level}
          bestScore={highScore}
          globalTimeLeft={globalTimeLeft}
          questionTimeLeft={questionTimeLeft}
        />

        <GameBoard
          status={status}
          mode={currentMode}
          question={question}
          score={score}
          bestScore={highScore}
          isNewHighScore={isNewHighScore}
          lives={lives}
          level={level}
          questionNumber={questionNumber}
          selectedAnswer={selectedAnswer}
          feedback={feedback}
          isAnswerLocked={isAnswerLocked}
          questionTimeLeft={questionTimeLeft}
          endReason={endReason}
          onAnswer={handleAnswerSelection}
          onRestart={handleRestartGame}
          onLeave={leaveGame}
        />
      </div>
    </main>
  )
}

export default AppShell
