import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const MotionSection = motion.section
const MotionArticle = motion.article

function ScorePanel({
  modeLabel,
  score,
  level,
  lives,
  bestScore,
  globalTimeLeft,
  questionTimeLeft,
}) {
  const stats = [
    { label: 'Mode', value: modeLabel },
    { label: 'Score', value: score },
    { label: 'Niveau', value: level },
    { label: 'Vies', value: lives },
    { label: 'Meilleur score', value: bestScore },
  ]

  if (globalTimeLeft !== null) {
    stats.push({ label: 'Timer global', value: `${globalTimeLeft}s` })
  }

  if (questionTimeLeft !== null) {
    stats.push({ label: 'Timer question', value: `${questionTimeLeft}s` })
  }

  const shouldReduceMotion = useReducedMotion()

  return (
    <MotionSection
      className="score-panel"
      aria-label="Etat de la partie"
      layout
      initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      transition={
        shouldReduceMotion
          ? undefined
          : {
              duration: 0.35,
              ease: [0.22, 1, 0.36, 1],
            }
      }
    >
      <AnimatePresence initial={false} mode="popLayout">
        {stats.map((stat, index) => (
          <MotionArticle
            key={stat.label}
            layout
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -10, scale: 0.98 }}
            transition={
              shouldReduceMotion
                ? undefined
                : {
                    duration: 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }
            }
            className={`panel score-panel__item${index === 1 ? ' score-panel__item--accent' : ''}`}
            aria-label={`${stat.label}: ${stat.value}`}
          >
            <p className="score-panel__label">{stat.label}</p>
            <p className="score-panel__value">{stat.value}</p>
          </MotionArticle>
        ))}
      </AnimatePresence>
    </MotionSection>
  )
}

export default ScorePanel
