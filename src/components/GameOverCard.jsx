import { motion, useReducedMotion } from 'motion/react'

const MotionArticle = motion.article
const MotionDiv = motion.div

function getGameOverCopy(endReason) {
  if (endReason === 'global-time') {
    return {
      title: 'Le chrono est tombe a zero',
      description:
        'Le temps global du mode timed est ecoule. Tu peux relancer tout de suite pour tenter d aller plus loin.',
    }
  }

  return {
    title: 'Toutes les vies ont ete utilisees',
    description:
      'La session s arrete ici, mais ta progression est conservee. Rejoue pour battre ton record sur ce mode.',
  }
}

function GameOverCard({
  mode,
  score,
  bestScore,
  isNewHighScore,
  level,
  endReason,
  onRestart,
  onLeave,
}) {
  const shouldReduceMotion = useReducedMotion()
  const { title, description } = getGameOverCopy(endReason)
  const titleId = `game-over-title-${mode.id}`

  return (
    <MotionArticle
      className="panel game-over-card"
      aria-labelledby={titleId}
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
      <div className="game-over-card__hero">
        <div className="game-over-card__intro">
          <p className="question-card__eyebrow">Session terminee</p>
          <h2 id={titleId} className="game-over-card__title">
            {title}
          </h2>
        </div>

        <div className="game-over-card__badges" aria-label="Resume du mode joue">
          <span className="chip chip--accent">Mode {mode.label}</span>
          {isNewHighScore ? (
            <span className="chip game-over-card__chip-success">
              Nouveau record
            </span>
          ) : null}
        </div>
      </div>

      <p className="game-over-card__description">
        Tu viens de terminer <strong>{mode.label}</strong>. {description}
      </p>

      <div className="game-over-card__summary" aria-label="Conseil de fin de partie">
        <p className="game-over-card__summary-text">
          Rejoue pour ameliorer ton score, ou retourne au menu pour essayer un
          autre rythme de jeu.
        </p>
      </div>

      <div className="game-over-card__stats" aria-label="Statistiques finales">
        <MotionDiv
          className="game-over-card__stat"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 0.26, delay: 0.04, ease: [0.22, 1, 0.36, 1] }
          }
        >
          <span>Mode joue</span>
          <strong>{mode.label}</strong>
        </MotionDiv>

        <MotionDiv
          className="game-over-card__stat"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 0.26, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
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
              : { duration: 0.26, delay: 0.12, ease: [0.22, 1, 0.36, 1] }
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
              : { duration: 0.26, delay: 0.16, ease: [0.22, 1, 0.36, 1] }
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
        <button
          type="button"
          className="action-button"
          aria-label={`Rejouer le mode ${mode.label}`}
          onClick={onRestart}
        >
          Rejouer
        </button>
        <button
          type="button"
          className="action-button action-button--ghost"
          aria-label="Retourner a la selection des modes"
          onClick={onLeave}
        >
          Retour aux modes
        </button>
      </MotionDiv>
    </MotionArticle>
  )
}

export default GameOverCard
