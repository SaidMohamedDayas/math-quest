import { useEffect, useState } from 'react'

const SOUND_STORAGE_KEY = 'math-quest:sound-enabled'

function readSoundPreference() {
  if (typeof window === 'undefined') {
    return true
  }

  const storedValue = window.localStorage.getItem(SOUND_STORAGE_KEY)

  if (storedValue === null) {
    return true
  }

  return storedValue === 'true'
}

function useSound() {
  const [isSoundEnabled, setIsSoundEnabled] = useState(readSoundPreference)

  useEffect(() => {
    if (typeof window === 'undefined') {
      return
    }

    window.localStorage.setItem(
      SOUND_STORAGE_KEY,
      String(isSoundEnabled),
    )
  }, [isSoundEnabled])

  function toggleSound() {
    setIsSoundEnabled((currentValue) => !currentValue)
  }

  return {
    isSoundEnabled,
    toggleSound,
  }
}

export default useSound
