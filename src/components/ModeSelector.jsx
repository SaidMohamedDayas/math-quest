function ModeSelector({ modes, selectedModeId, onSelect }) {
  return (
    <section className="panel mode-selector" aria-labelledby="mode-selector-title">
      <div className="section-heading">
        <p className="section-heading__eyebrow">Modes</p>
        <h2 id="mode-selector-title">Choisis une base de jeu</h2>
      </div>

      <div className="mode-selector__grid">
        {modes.map((mode) => {
          const isActive = mode.id === selectedModeId

          return (
            <button
              key={mode.id}
              type="button"
              className={`mode-selector__button${isActive ? ' is-active' : ''}`}
              aria-pressed={isActive}
              onClick={() => onSelect(mode.id)}
            >
              <span className="mode-selector__label">{mode.label}</span>
              <span className="mode-selector__description">{mode.description}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default ModeSelector
