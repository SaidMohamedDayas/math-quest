import { AnimatePresence, motion } from 'motion/react'
import GameOverCard from './GameOverCard.jsx'
import QuestionCard from './QuestionCard.jsx'

const MotionDiv = motion.div

function GameBoard({
  isGameOver,
  mode,
  question,
  score,
  highScore,
  currentRound,
  totalRounds,
  onAdvance,
  onRestart,
}) {
  const activeKey = isGameOver ? 'game-over' : question.id

  return (
    <section className="game-board" aria-label="Plateau de jeu">
      <AnimatePresence mode="wait">
        <MotionDiv
          key={activeKey}
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -14, scale: 0.98 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {isGameOver ? (
            <GameOverCard
              mode={mode}
              score={score}
              highScore={highScore}
              onRestart={onRestart}
            />
          ) : (
            <QuestionCard
              mode={mode}
              question={question}
              currentRound={currentRound}
              totalRounds={totalRounds}
              onAdvance={onAdvance}
            />
          )}
        </MotionDiv>
      </AnimatePresence>
    </section>
  )
}

export default GameBoard
