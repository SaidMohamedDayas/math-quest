function GameOverCard({ mode, score, highScore, onRestart }) {
  return (
    <article className="panel game-over-card">
      <div>
        <p className="question-card__eyebrow">Session terminee</p>
        <h2 className="game-over-card__title">Le squelette du flow est en place</h2>
        <p className="game-over-card__description">
          Le mode <strong>{mode.label}</strong> a atteint sa fin de partie
          minimale. La logique complete viendra dans les prochaines taches.
        </p>
      </div>

      <div className="game-over-card__stats">
        <div className="game-over-card__stat">
          <span>Score final</span>
          <strong>{score}</strong>
        </div>
        <div className="game-over-card__stat">
          <span>Meilleur score</span>
          <strong>{highScore}</strong>
        </div>
      </div>

      <button type="button" className="action-button" onClick={onRestart}>
        Relancer une partie
      </button>
    </article>
  )
}

export default GameOverCard
