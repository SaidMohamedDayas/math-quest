function SoundToggle({ isEnabled, onToggle }) {
  return (
    <button
      type="button"
      className={`sound-toggle${isEnabled ? ' is-enabled' : ''}`}
      aria-pressed={isEnabled}
      aria-label={isEnabled ? 'Desactiver le son' : 'Activer le son'}
      onClick={onToggle}
    >
      <span className="sound-toggle__copy">
        <span className="sound-toggle__label">Sound</span>
        <span className="sound-toggle__hint">
          {isEnabled ? 'On' : 'Off'}
        </span>
      </span>
      <span className="sound-toggle__track" aria-hidden="true">
        <span className="sound-toggle__thumb" />
      </span>
    </button>
  )
}

export default SoundToggle
