function GameOverCard({
  mode,
  score,
  bestScore,
  level,
  endReason,
  onRestart,
  onLeave,
}) {
  const title =
    endReason === 'global-time' ? 'Le chrono a gagne' : 'Tu n as plus de vies'
  const description =
    endReason === 'global-time'
      ? 'Le temps global du mode timed est arrive a zero.'
      : 'Toutes les vies ont ete consommees sur cette session.'

  return (
    <article className="panel game-over-card">
      <div>
        <p className="question-card__eyebrow">Session terminee</p>
        <h2 className="game-over-card__title">{title}</h2>
        <p className="game-over-card__description">
          Le mode <strong>{mode.label}</strong> est termine. {description}
        </p>
      </div>

      <div className="game-over-card__stats">
        <div className="game-over-card__stat">
          <span>Score final</span>
          <strong>{score}</strong>
        </div>
        <div className="game-over-card__stat">
          <span>Meilleur score</span>
          <strong>{bestScore}</strong>
        </div>
        <div className="game-over-card__stat">
          <span>Niveau atteint</span>
          <strong>{level}</strong>
        </div>
      </div>

      <div className="game-over-card__actions">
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
      </div>
    </article>
  )
}

export default GameOverCard
