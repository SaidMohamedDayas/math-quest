function SoundToggle({ isEnabled, onToggle }) {
  return (
    <button
      type="button"
      className="sound-toggle"
      aria-pressed={isEnabled}
      onClick={onToggle}
    >
      <span className="sound-toggle__label">Sound</span>
      <span className="sound-toggle__value">
        {isEnabled ? 'On' : 'Off'}
      </span>
    </button>
  )
}

export default SoundToggle
