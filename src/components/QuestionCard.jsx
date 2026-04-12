import { AnimatePresence, motion, useReducedMotion } from 'motion/react'

const MotionArticle = motion.article
const MotionDiv = motion.div
const MotionButton = motion.button
const MotionP = motion.p

const optionLabels = ['A', 'B', 'C', 'D']

const optionListVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
}

const optionVariants = {
  hidden: {
    opacity: 0,
    y: 12,
    scale: 0.985,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.26,
      ease: [0.22, 1, 0.36, 1],
    },
  },
}

function getOptionState({ option, answer, selectedAnswer, isAnswerLocked }) {
  if (!isAnswerLocked) {
    return selectedAnswer === option ? 'selected' : 'idle'
  }

  if (option === answer) {
    return 'correct'
  }

  if (selectedAnswer === option) {
    return 'wrong'
  }

  return 'idle'
}

function getOptionStateLabel(optionState, isAnswerLocked) {
  if (!isAnswerLocked) {
    return 'Choisir cette reponse'
  }

  if (optionState === 'correct') {
    return 'Bonne reponse'
  }

  if (optionState === 'wrong') {
    return 'Ta selection'
  }

  return 'Option'
}

function getOptionAriaLabel({
  optionLabel,
  option,
  optionState,
  isAnswerLocked,
}) {
  if (!isAnswerLocked) {
    return `Reponse ${optionLabel}, ${option}. Appuyer pour choisir cette reponse.`
  }

  if (optionState === 'correct') {
    return `Reponse ${optionLabel}, ${option}. Bonne reponse.`
  }

  if (optionState === 'wrong') {
    return `Reponse ${optionLabel}, ${option}. Reponse selectionnee, incorrecte.`
  }

  return `Reponse ${optionLabel}, ${option}. Option non selectionnee.`
}

function QuestionCard({
  mode,
  question,
  questionNumber,
  level,
  feedback,
  selectedAnswer,
  isAnswerLocked,
  questionTimeLeft,
  onAnswer,
}) {
  const shouldReduceMotion = useReducedMotion()
  const promptId = `${question.id}-prompt`
  const helpId = `${question.id}-help`
  const feedbackId = `${question.id}-feedback`

  return (
    <MotionArticle
      className="panel question-card"
      aria-labelledby={promptId}
      aria-describedby={`${helpId} ${feedbackId}`}
      initial={shouldReduceMotion ? false : { opacity: 0, x: 18 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, x: 0 }}
      transition={
        shouldReduceMotion
          ? undefined
          : { duration: 0.32, ease: [0.22, 1, 0.36, 1] }
      }
    >
      <div className="question-card__meta">
        <span className="chip">Question {questionNumber}</span>
        <span className="chip chip--accent">{mode.label}</span>
      </div>

      <div className="question-card__body">
        <p className="question-card__eyebrow">Niveau {level}</p>
        <MotionP
          id={promptId}
          className="question-card__prompt"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 0.28, delay: 0.04, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {question.text}
        </MotionP>
        <MotionP
          id={helpId}
          className="question-card__supporting"
          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
          animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
          transition={
            shouldReduceMotion
              ? undefined
              : { duration: 0.26, delay: 0.08, ease: [0.22, 1, 0.36, 1] }
          }
        >
          {isAnswerLocked
            ? 'Resultat affiche. La prochaine question arrive automatiquement.'
            : 'Choisis la bonne reponse parmi les quatre propositions. Une seule option est correcte.'}
        </MotionP>
        <MotionDiv
          className="question-card__options"
          aria-label="Reponses possibles"
          initial={shouldReduceMotion ? false : 'hidden'}
          animate={shouldReduceMotion ? undefined : 'visible'}
          variants={shouldReduceMotion ? undefined : optionListVariants}
        >
          {question.options.map((option, index) => {
            const optionState = getOptionState({
              option,
              answer: question.answer,
              selectedAnswer,
              isAnswerLocked,
            })

            return (
              <MotionButton
                key={`${question.id}-${option}`}
                layout
                type="button"
                variants={shouldReduceMotion ? undefined : optionVariants}
                whileHover={
                  shouldReduceMotion || isAnswerLocked
                    ? undefined
                    : { y: -3, scale: 1.01 }
                }
                whileTap={
                  shouldReduceMotion || isAnswerLocked
                    ? undefined
                    : { scale: 0.985 }
                }
                className={[
                  'question-option',
                  optionState === 'selected' ? 'is-selected' : '',
                  optionState === 'correct' ? 'is-correct' : '',
                  optionState === 'wrong' ? 'is-wrong' : '',
                ]
                  .filter(Boolean)
                  .join(' ')}
                disabled={isAnswerLocked}
                aria-label={getOptionAriaLabel({
                  optionLabel: optionLabels[index] ?? index + 1,
                  option,
                  optionState,
                  isAnswerLocked,
                })}
                aria-disabled={isAnswerLocked}
                aria-pressed={selectedAnswer === option}
                aria-describedby={feedback ? feedbackId : helpId}
                onClick={() => onAnswer(option)}
              >
                <span className="question-option__index">
                  {optionLabels[index] ?? index + 1}
                </span>
                <span className="question-option__content">
                  <span className="question-option__value">{option}</span>
                  <span className="question-option__state">
                    {getOptionStateLabel(optionState, isAnswerLocked)}
                  </span>
                </span>
              </MotionButton>
            )
          })}
        </MotionDiv>

        <AnimatePresence mode="wait" initial={false}>
          <MotionP
            key={feedback?.message ?? 'question-idle'}
            id={feedbackId}
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
            transition={
              shouldReduceMotion
                ? undefined
                : { duration: 0.22, ease: [0.22, 1, 0.36, 1] }
            }
            className={`question-card__feedback${feedback ? ` is-${feedback.type}` : ''}`}
          >
            {feedback?.message ?? 'Choisis la bonne reponse pour continuer.'}
          </MotionP>
        </AnimatePresence>
      </div>

      <div className="question-card__footer">
        <span className="chip">
          {isAnswerLocked ? 'Verification en cours' : '4 choix plausibles'}
        </span>
        {questionTimeLeft !== null ? (
          <span className="chip chip--accent">{questionTimeLeft}s restantes</span>
        ) : null}
      </div>
    </MotionArticle>
  )
}

export default QuestionCard
