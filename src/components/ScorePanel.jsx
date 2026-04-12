function ScorePanel({
  status,
  modeLabel,
  score,
  lives,
  level,
  questionNumber,
  globalTimeLeft,
  questionTimeLeft,
}) {
  const stats = [
    { label: 'Mode', value: modeLabel },
    { label: 'Score', value: score },
    { label: 'Vies', value: lives },
    { label: 'Niveau', value: level },
    { label: 'Question', value: status === 'idle' ? '--' : questionNumber },
    {
      label: globalTimeLeft !== null ? 'Temps total' : 'Chrono question',
      value:
        globalTimeLeft !== null
          ? `${globalTimeLeft}s`
          : questionTimeLeft !== null
            ? `${questionTimeLeft}s`
            : '--',
    },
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
