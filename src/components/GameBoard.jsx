import { AnimatePresence, motion } from 'motion/react'
import GameOverCard from './GameOverCard.jsx'
import QuestionCard from './QuestionCard.jsx'

const MotionDiv = motion.div

function GameBoard({
  bestScore,
  endReason,
  feedback,
  isAnswerLocked,
  lives,
  level,
  mode,
  onAnswer,
  onLeave,
  question,
  questionNumber,
  questionTimeLeft,
  score,
  selectedAnswer,
  status,
  onRestart,
}) {
  const activeKey =
    status === 'playing' && question ? question.id : status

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
          {status === 'game-over' ? (
            <GameOverCard
              mode={mode}
              score={score}
              bestScore={bestScore}
              level={level}
              endReason={endReason}
              onRestart={onRestart}
              onLeave={onLeave}
            />
          ) : status === 'playing' && question ? (
            <div className="game-board__active">
              <div className="panel game-board__overview">
                <div className="game-board__headline">
                  <p className="question-card__eyebrow">Round actif</p>
                  <h2 className="game-board__title">{mode.label} challenge</h2>
                  <p className="game-board__description">{mode.description}</p>
                </div>

                <div className="game-board__legend" aria-label="Contexte de la question">
                  <div className="game-board__legend-item">
                    <span className="game-board__legend-label">Question</span>
                    <strong className="game-board__legend-value">{questionNumber}</strong>
                  </div>
                  <div className="game-board__legend-item">
                    <span className="game-board__legend-label">Niveau</span>
                    <strong className="game-board__legend-value">{level}</strong>
                  </div>
                  <div className="game-board__legend-item">
                    <span className="game-board__legend-label">Phase</span>
                    <strong className="game-board__legend-value">
                      {isAnswerLocked ? 'Verrouillee' : 'Choix libre'}
                    </strong>
                  </div>
                </div>
              </div>

              <QuestionCard
                mode={mode}
                question={question}
                questionNumber={questionNumber}
                level={level}
                feedback={feedback}
                selectedAnswer={selectedAnswer}
                isAnswerLocked={isAnswerLocked}
                questionTimeLeft={questionTimeLeft}
                onAnswer={onAnswer}
              />
            </div>
          ) : (
            <article className="panel game-board__empty">
              <p className="question-card__eyebrow">Ready</p>
              <h2 className="game-over-card__title">Selectionne un mode pour jouer</h2>
              <p className="game-over-card__description">
                Clique sur un mode ci-dessus pour lancer une partie. Le score,
                les vies, le niveau et les timers seront ensuite geres
                automatiquement.
              </p>
              <div className="game-over-card__stats">
                <div className="game-over-card__stat">
                  <span>Mode preselectionne</span>
                  <strong>{mode.label}</strong>
                </div>
                <div className="game-over-card__stat">
                  <span>Vies de depart</span>
                  <strong>{lives}</strong>
                </div>
              </div>
            </article>
          )}
        </MotionDiv>
      </AnimatePresence>
    </section>
  )
}

export default GameBoard
