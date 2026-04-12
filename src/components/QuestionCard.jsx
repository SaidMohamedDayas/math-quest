const optionLabels = ['A', 'B', 'C', 'D']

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
    return 'Tap to answer'
  }

  if (optionState === 'correct') {
    return 'Bonne reponse'
  }

  if (optionState === 'wrong') {
    return 'Ta selection'
  }

  return 'Option'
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
  return (
    <article className="panel question-card">
      <div className="question-card__meta">
        <span className="chip">Question {questionNumber}</span>
        <span className="chip chip--accent">{mode.label}</span>
      </div>

      <div className="question-card__body">
        <p className="question-card__eyebrow">Niveau {level}</p>
        <p className="question-card__prompt">{question.text}</p>
        <p className="question-card__supporting">
          {isAnswerLocked
            ? 'Resultat affiche. La prochaine question arrive automatiquement.'
            : 'Choisis la reponse la plus juste parmi les quatre propositions.'}
        </p>
        <div className="question-card__options" aria-label="Reponses possibles">
          {question.options.map((option, index) => {
            const optionState = getOptionState({
              option,
              answer: question.answer,
              selectedAnswer,
              isAnswerLocked,
            })

            return (
              <button
                key={`${question.id}-${option}`}
              type="button"
              className={[
                'question-option',
                  optionState === 'selected' ? 'is-selected' : '',
                  optionState === 'correct' ? 'is-correct' : '',
                  optionState === 'wrong' ? 'is-wrong' : '',
              ]
                .filter(Boolean)
                .join(' ')}
              disabled={isAnswerLocked}
              aria-disabled={isAnswerLocked}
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
              </button>
            )
          })}
        </div>

        <p
          role="status"
          aria-live="polite"
          className={`question-card__feedback${feedback ? ` is-${feedback.type}` : ''}`}
        >
          {feedback?.message ?? 'Choisis la bonne reponse pour continuer.'}
        </p>
      </div>

      <div className="question-card__footer">
        <span className="chip">
          {isAnswerLocked ? 'Verification en cours' : '4 choix plausibles'}
        </span>
        {questionTimeLeft !== null ? (
          <span className="chip chip--accent">{questionTimeLeft}s restantes</span>
        ) : null}
      </div>
    </article>
  )
}

export default QuestionCard
