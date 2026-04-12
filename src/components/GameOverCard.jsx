import { motion, useReducedMotion } from 'motion/react'

const MotionArticle = motion.article
const MotionDiv = motion.div

function GameOverCard({
  mode,
  score,
  bestScore,
  level,
  endReason,
  onRestart,
  onLeave,
}) {
  const shouldReduceMotion = useReducedMotion()
  const title =
    endReason === 'global-time' ? 'Le chrono a gagne' : 'Tu n as plus de vies'
  const description =
    endReason === 'global-time'
      ? 'Le temps global du mode timed est arrive a zero.'
      : 'Toutes les vies ont ete consommees sur cette session.'

  return (
    <MotionArticle
      className="panel game-over-card"
      initial={
        shouldReduceMotion
          ? false
          : { opacity: 0, y: 24, scale: 0.985 }
      }
      animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
      exit={
        shouldReduceMotion
          ? undefined
          : { opacity: 0, y: -18, scale: 0.985 }
      }
      transition={
        shouldReduceMotion
          ? undefined
          : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
      }
    >
      <div>
        <p className="question-card__eyebrow">Session terminee</p>
        <h2 className="game-over-card__title">{title}</h2>
        <p className="game-over-card__description">
          Le mode <strong>{mode.label}</strong> est termine. {description}
        </p>
      </div>

      <div className="game-over-card__stats">
        <MotionDiv
          className="game-over-card__stat"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 0.26, delay: 0.06, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <span>Score final</span>
          <strong>{score}</strong>
        </MotionDiv>
        <MotionDiv
          className="game-over-card__stat"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 0.26, delay: 0.1, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <span>Meilleur score</span>
          <strong>{bestScore}</strong>
        </MotionDiv>
        <MotionDiv
          className="game-over-card__stat"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 0.26, delay: 0.14, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <span>Niveau atteint</span>
          <strong>{level}</strong>
        </MotionDiv>
      </div>

      <MotionDiv
        className="game-over-card__actions"
        initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
        animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
        transition={
          shouldReduceMotion
            ? undefined
            : { duration: 0.26, delay: 0.18, ease: [0.22, 1, 0.36, 1] }
        }
      >
        <button type="button" className="action-button" onClick={onRestart}>
          Relancer une partie
        </button>
        <button
          type="button"
          className="action-button action-button--ghost"
          onClick={onLeave}
        >
          Retour aux modes
        </button>
      </MotionDiv>
    </MotionArticle>
  )
}

export default GameOverCard
