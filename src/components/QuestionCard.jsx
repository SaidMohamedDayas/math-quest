function QuestionCard({ mode, question, currentRound, totalRounds, onAdvance }) {
  return (
    <article className="panel question-card">
      <div className="question-card__meta">
        <span className="chip">
          Question {currentRound}/{totalRounds}
        </span>
        <span className="chip chip--accent">{mode.label}</span>
      </div>

      <div className="question-card__body">
        <p className="question-card__eyebrow">Question prototype</p>
        <p className="question-card__prompt">{question.prompt}</p>
        <p className="question-card__hint">{question.hint}</p>
      </div>

      <div className="question-card__footer">
        <button type="button" className="action-button" onClick={onAdvance}>
          Simuler une bonne reponse
        </button>
      </div>
    </article>
  )
}

export default QuestionCard
