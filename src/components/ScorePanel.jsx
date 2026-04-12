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

  return (
    <section className="score-panel" aria-label="Etat de la partie">
      {stats.map((stat, index) => (
        <article
          key={stat.label}
          className={`panel score-panel__item${index === 1 ? ' score-panel__item--accent' : ''}`}
        >
          <p className="score-panel__label">{stat.label}</p>
          <p className="score-panel__value">{stat.value}</p>
        </article>
      ))}
    </section>
  )
}

export default ScorePanel
