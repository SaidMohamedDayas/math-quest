import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import GameOverCard from './GameOverCard.jsx'
import QuestionCard from './QuestionCard.jsx'

const MotionDiv = motion.div

function GameBoard({
  bestScore,
  endReason,
  feedback,
  isAnswerLocked,
  isNewHighScore,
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
  const shouldReduceMotion = useReducedMotion()
  const activeKey =
    status === 'playing' && question ? question.id : status

  return (
    <section className="game-board" aria-label="Plateau de jeu">
      <AnimatePresence mode="wait">
        <MotionDiv
          key={activeKey}
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 22, scale: 0.985 }
          }
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
          exit={
            shouldReduceMotion
              ? undefined
              : { opacity: 0, y: -14, scale: 0.985 }
          }
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {status === 'game-over' ? (
            <GameOverCard
              mode={mode}
              score={score}
              bestScore={bestScore}
              isNewHighScore={isNewHighScore}
              level={level}
              endReason={endReason}
              onRestart={onRestart}
              onLeave={onLeave}
            />
          ) : status === 'playing' && question ? (
            <MotionDiv
              className="game-board__active"
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={shouldReduceMotion ? undefined : { opacity: 1 }}
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 0.28,
                      staggerChildren: 0.06,
                    }
              }
            >
              <MotionDiv
                className="panel game-board__overview"
                initial={shouldReduceMotion ? false : { opacity: 0, x: -16 }}
                animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
                transition={
                  shouldReduceMotion
                    ? undefined
                    : { duration: 0.3, ease: [0.22, 1, 0.36, 1] }
                }
              >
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
              </MotionDiv>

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
            </MotionDiv>
          ) : (
            <article
              className="panel game-board__empty"
              aria-labelledby="game-board-empty-title"
            >
              <p className="question-card__eyebrow">Pret a jouer</p>
              <h2 id="game-board-empty-title" className="game-over-card__title">
                Selectionne un mode pour commencer
              </h2>
              <p className="game-over-card__description">
                Chaque mode ajuste les vies, le rythme et le chrono. Sur mobile
                comme sur desktop, un simple appui sur une carte demarre la
                session.
              </p>
              <div className="game-board__empty-note">
                Le meilleur score est suivi pour chaque mode afin que tu voies
                rapidement ta progression.
              </div>
              <div
                className="game-over-card__stats"
                aria-label="Contexte du mode preselectionne"
              >
                <div className="game-over-card__stat">
                  <span>Mode preselectionne</span>
                  <strong>{mode.label}</strong>
                </div>
                <div className="game-over-card__stat">
                  <span>Vies de depart</span>
                  <strong>{lives}</strong>
                </div>
                <div className="game-over-card__stat">
                  <span>Statut</span>
                  <strong>En attente</strong>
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
