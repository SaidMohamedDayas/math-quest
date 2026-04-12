function ScorePanel({
  modeLabel,
  score,
  highScore,
  currentRound,
  totalRounds,
}) {
  const stats = [
    { label: 'Mode', value: modeLabel },
    { label: 'Score', value: score },
    { label: 'Record', value: highScore },
    { label: 'Progression', value: `${currentRound}/${totalRounds}` },
  ]

  return (
    <section className="score-panel" aria-label="Etat de la partie">
      {stats.map((stat) => (
        <article key={stat.label} className="panel score-panel__item">
          <p className="score-panel__label">{stat.label}</p>
          <p className="score-panel__value">{stat.value}</p>
        </article>
      ))}
    </section>
  )
}

export default ScorePanel
