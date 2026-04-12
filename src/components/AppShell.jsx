import { useState } from 'react'
import { motion } from 'motion/react'
import AnimatedBackground from './AnimatedBackground.jsx'
import GameBoard from './GameBoard.jsx'
import ModeSelector from './ModeSelector.jsx'
import ScorePanel from './ScorePanel.jsx'
import SoundToggle from './SoundToggle.jsx'
import useGameEngine from '../hooks/useGameEngine.js'
import useHighScore from '../hooks/useHighScore.js'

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
  const { highScore } = useHighScore({
    modeId,
    score,
    isGameOver: status === 'game-over',
  })
  const [isSoundEnabled, setIsSoundEnabled] = useState(true)

  function handleToggleSound() {
    setIsSoundEnabled((currentValue) => !currentValue)
  }

  return (
    <main className="app-shell">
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
            <h1>Math puzzle game scaffold</h1>
            <p className="app-shell__lede">
              {isIdle
                ? 'Choisis un mode pour demarrer une partie. Toute la logique de jeu est centralisee dans le hook.'
                : `Mode ${currentMode.label} en cours. Les timers, vies, feedbacks et transitions sont geres par le moteur.`}
            </p>
          </div>

          <div className="app-shell__actions">
            <span className="chip chip--accent">{currentMode.label}</span>
            <SoundToggle
              isEnabled={isSoundEnabled}
              onToggle={handleToggleSound}
            />
            {!isIdle ? (
              <button
                type="button"
                className="action-button action-button--ghost"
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
          onSelect={startGame}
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
          lives={lives}
          level={level}
          questionNumber={questionNumber}
          selectedAnswer={selectedAnswer}
          feedback={feedback}
          isAnswerLocked={isAnswerLocked}
          questionTimeLeft={questionTimeLeft}
          endReason={endReason}
          onAnswer={handleAnswer}
          onRestart={restartGame}
          onLeave={leaveGame}
        />
      </div>
    </main>
  )
}

export default AppShell
