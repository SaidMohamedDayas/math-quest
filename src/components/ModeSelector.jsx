import { motion, useReducedMotion } from 'motion/react'

const MotionDiv = motion.div
const MotionButton = motion.button

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.06,
      delayChildren: 0.04,
    },
  },
}

const cardVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.35,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function ModeIcon({ icon }) {
  if (icon === 'clock') {
    return (
      <svg viewBox="0 0 24 24" className="mode-selector__icon-svg" aria-hidden="true">
        <circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M12 7.5v5l3 2" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (icon === 'pulse') {
    return (
      <svg viewBox="0 0 24 24" className="mode-selector__icon-svg" aria-hidden="true">
        <path d="M3 12h4l2.1-4.2 3.2 8.4 2.2-4h6.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (icon === 'spark') {
    return (
      <svg viewBox="0 0 24 24" className="mode-selector__icon-svg" aria-hidden="true">
        <path d="M12 3.5 14 9l5.5 2-5.5 2L12 18.5 10 13 4.5 11 10 9 12 3.5Z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" className="mode-selector__icon-svg" aria-hidden="true">
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  )
}

function buildTimingLabel(mode) {
  if (mode.totalTime) {
    return `${mode.totalTime}s total`
  }

  if (mode.perQuestionTimer) {
    return `${mode.perQuestionTimer}s / question`
  }

  return 'Sans chrono'
}

function buildModeTags(mode) {
  return [
    `${mode.initialLives} vies`,
    buildTimingLabel(mode),
    mode.kidMode ? 'Jeune public' : 'Tous niveaux',
  ]
}

function ModeSelector({ modes, selectedModeId, onSelect }) {
  const shouldReduceMotion = useReducedMotion()

  return (
    <section className="panel mode-selector" aria-labelledby="mode-selector-title">
      <div className="section-heading">
        <p className="section-heading__eyebrow">Modes</p>
        <h2 id="mode-selector-title">Choisis une base de jeu</h2>
      </div>

      <MotionDiv
        className="mode-selector__grid"
        initial={shouldReduceMotion ? false : 'hidden'}
        animate={shouldReduceMotion ? undefined : 'visible'}
        variants={shouldReduceMotion ? undefined : gridVariants}
      >
        {modes.map((mode, index) => {
          const isActive = mode.id === selectedModeId
          const tags = buildModeTags(mode)

          return (
            <MotionButton
              key={mode.id}
              type="button"
              className={`mode-selector__card${isActive ? ' is-active' : ''}`}
              aria-pressed={isActive}
              aria-label={`Lancer le mode ${mode.label}, ${mode.initialLives} vies, ${buildTimingLabel(mode)}`}
              variants={shouldReduceMotion ? undefined : cardVariants}
              transition={
                shouldReduceMotion
                  ? undefined
                  : { duration: 0.35, delay: index * 0.01, ease: [0.22, 1, 0.36, 1] }
              }
              whileTap={shouldReduceMotion ? undefined : { scale: 0.985 }}
              onClick={() => onSelect(mode.id)}
            >
              <div className="mode-selector__card-top">
                <span className="mode-selector__icon-shell">
                  <ModeIcon icon={mode.icon} />
                </span>
                <span className="mode-selector__launch">
                  {isActive ? 'Selectionne' : 'Jouer'}
                </span>
              </div>

              <div className="mode-selector__card-body">
                <span className="mode-selector__label">{mode.label}</span>
                <span className="mode-selector__description">{mode.description}</span>
              </div>

              <div className="mode-selector__stats" aria-label={`Details du mode ${mode.label}`}>
                <div className="mode-selector__stat">
                  <span className="mode-selector__stat-label">Vies</span>
                  <strong className="mode-selector__stat-value">{mode.initialLives}</strong>
                </div>
                <div className="mode-selector__stat">
                  <span className="mode-selector__stat-label">Chrono</span>
                  <strong className="mode-selector__stat-value">
                    {buildTimingLabel(mode)}
                  </strong>
                </div>
              </div>

              <div className="mode-selector__tags">
                {tags.map((tag) => (
                  <span key={`${mode.id}-${tag}`} className="mode-selector__tag">
                    {tag}
                  </span>
                ))}
              </div>
            </MotionButton>
          )
        })}
      </MotionDiv>
    </section>
  )
}

export default ModeSelector
