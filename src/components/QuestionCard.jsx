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
        <div className="question-card__options" aria-label="Reponses possibles">
          {question.options.map((option) => (
            <button
              key={option}
              type="button"
              className={[
                'question-option',
                selectedAnswer === option ? 'is-selected' : '',
                isAnswerLocked && option === question.answer ? 'is-correct' : '',
                isAnswerLocked &&
                selectedAnswer === option &&
                option !== question.answer
                  ? 'is-wrong'
                  : '',
              ]
                .filter(Boolean)
                .join(' ')}
              disabled={isAnswerLocked}
              onClick={() => onAnswer(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <p
          className={`question-card__feedback${feedback ? ` is-${feedback.type}` : ''}`}
        >
          {feedback?.message ?? 'Choisis la bonne reponse pour continuer.'}
        </p>
      </div>

      <div className="question-card__footer">
        <span className="chip">4 choix plausibles</span>
        {questionTimeLeft !== null ? (
          <span className="chip chip--accent">{questionTimeLeft}s</span>
        ) : null}
      </div>
    </article>
  )
}

export default QuestionCard
