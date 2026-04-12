const themeOptions = [
  { value: 'light', label: 'Clair' },
  { value: 'dark', label: 'Sombre' },
  { value: 'system', label: 'Systeme' },
]

function formatThemeLabel(theme) {
  return theme === 'light' ? 'Clair' : 'Sombre'
}

function ThemeSelector({ value, effectiveTheme, onChange }) {
  const activeThemeLabel = formatThemeLabel(effectiveTheme)

  return (
    <section className="theme-selector" aria-label="Selection du theme">
      <div className="theme-selector__header">
        <span className="theme-selector__label">Theme</span>
        <span className="theme-selector__status">
          {value === 'system'
            ? `Systeme: ${activeThemeLabel}`
            : `Actif: ${activeThemeLabel}`}
        </span>
      </div>

      <div
        className="theme-selector__controls"
        role="group"
        aria-label="Choisir un theme"
      >
        {themeOptions.map((option) => (
          <button
            key={option.value}
            type="button"
            className={`theme-selector__button${value === option.value ? ' is-active' : ''}`}
            aria-pressed={value === option.value}
            aria-label={`Activer le theme ${option.label.toLowerCase()}`}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
    </section>
  )
}

export default ThemeSelector
