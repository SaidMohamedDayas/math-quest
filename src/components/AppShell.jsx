import { motion } from 'motion/react'
import AnimatedBackground from './AnimatedBackground.jsx'
import GameBoard from './GameBoard.jsx'
import ModeSelector from './ModeSelector.jsx'
import ScorePanel from './ScorePanel.jsx'
import SoundToggle from './SoundToggle.jsx'
import useGameEngine from '../hooks/useGameEngine.js'
import useHighScore from '../hooks/useHighScore.js'
import useSound from '../hooks/useSound.js'

const MotionHeader = motion.header

function AppShell() {
  const {
    currentMode,
    isGameOver,
    modeId,
    modes,
    question,
    questionIndex,
    score,
    totalQuestions,
    selectMode,
    advanceRound,
    restartGame,
  } = useGameEngine()
  const { highScore } = useHighScore(modeId, score)
  const { isSoundEnabled, toggleSound } = useSound()

  const progressValue = isGameOver ? totalQuestions : questionIndex + 1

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
              Base modulaire React + Motion avec un rendu propre, responsive et
              volontairement minimal.
            </p>
          </div>

          <SoundToggle
            isEnabled={isSoundEnabled}
            onToggle={toggleSound}
          />
        </MotionHeader>

        <ModeSelector
          modes={modes}
          selectedModeId={modeId}
          onSelect={selectMode}
        />

        <ScorePanel
          modeLabel={currentMode.label}
          score={score}
          highScore={highScore}
          currentRound={progressValue}
          totalRounds={totalQuestions}
        />

        <GameBoard
          isGameOver={isGameOver}
          mode={currentMode}
          question={question}
          score={score}
          highScore={highScore}
          currentRound={progressValue}
          totalRounds={totalQuestions}
          onAdvance={advanceRound}
          onRestart={restartGame}
        />
      </div>
    </main>
  )
}

export default AppShell
