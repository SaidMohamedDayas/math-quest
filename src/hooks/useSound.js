import { useEffect, useRef, useState } from 'react'

const SOUND_STORAGE_KEY = 'math-quest:sound-enabled'
const MIN_GAIN = 0.0001

const soundRecipes = {
  start: [
    { frequency: 392, duration: 0.12, delay: 0, gain: 0.04, type: 'triangle' },
    { frequency: 523.25, duration: 0.14, delay: 0.1, gain: 0.05, type: 'triangle' },
  ],
  correct: [
    { frequency: 523.25, duration: 0.1, delay: 0, gain: 0.04, type: 'sine' },
    { frequency: 659.25, duration: 0.12, delay: 0.08, gain: 0.05, type: 'sine' },
    { frequency: 783.99, duration: 0.16, delay: 0.16, gain: 0.045, type: 'triangle' },
  ],
  wrong: [
    { frequency: 261.63, duration: 0.12, delay: 0, gain: 0.045, type: 'sawtooth' },
    { frequency: 196, duration: 0.16, delay: 0.1, gain: 0.04, type: 'sawtooth' },
  ],
  gameOver: [
    { frequency: 329.63, duration: 0.12, delay: 0, gain: 0.03, type: 'triangle' },
    { frequency: 246.94, duration: 0.18, delay: 0.12, gain: 0.04, type: 'triangle' },
    { frequency: 164.81, duration: 0.24, delay: 0.26, gain: 0.05, type: 'sine' },
  ],
}

function readSoundPreference() {
  if (typeof window === 'undefined') {
    return true
  }

  try {
    const storedValue = window.localStorage.getItem(SOUND_STORAGE_KEY)

    if (storedValue === null) {
      return true
    }

    return storedValue === 'true'
  } catch {
    return true
  }
}

function writeSoundPreference(isEnabled) {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, String(isEnabled))
  } catch {
    // Ignore storage failures and keep the UI responsive.
  }
}

function getAudioContextConstructor() {
  if (typeof window === 'undefined') {
    return null
  }

  return window.AudioContext ?? window.webkitAudioContext ?? null
}

function scheduleTone(context, tone) {
  const oscillator = context.createOscillator()
  const gainNode = context.createGain()
  const startAt = context.currentTime + tone.delay
  const peakGain = tone.gain ?? 0.04
  const attackDuration = tone.attack ?? 0.01
  const fadeStart = startAt + tone.duration
  const stopAt = fadeStart + (tone.release ?? 0.12)

  oscillator.type = tone.type ?? 'sine'
  oscillator.frequency.setValueAtTime(tone.frequency, startAt)

  gainNode.gain.setValueAtTime(MIN_GAIN, startAt)
  gainNode.gain.exponentialRampToValueAtTime(peakGain, startAt + attackDuration)
  gainNode.gain.exponentialRampToValueAtTime(MIN_GAIN, stopAt)

  oscillator.connect(gainNode)
  gainNode.connect(context.destination)

  oscillator.start(startAt)
  oscillator.stop(stopAt)

  oscillator.onended = () => {
    oscillator.disconnect()
    gainNode.disconnect()
  }
}

function useSound() {
  const [isSoundEnabled, setIsSoundEnabled] = useState(readSoundPreference)
  const audioContextRef = useRef(null)

  useEffect(() => {
    writeSoundPreference(isSoundEnabled)
  }, [isSoundEnabled])

  useEffect(() => {
    return () => {
      const context = audioContextRef.current

      if (!context) {
        return
      }

      audioContextRef.current = null

      try {
        void context.close()
      } catch {
        // Ignore cleanup failures.
      }
    }
  }, [])

  function getAudioContext() {
    if (audioContextRef.current) {
      return audioContextRef.current
    }

    const AudioContextConstructor = getAudioContextConstructor()

    if (!AudioContextConstructor) {
      return null
    }

    try {
      const context = new AudioContextConstructor()

      audioContextRef.current = context
      return context
    } catch {
      return null
    }
  }

  async function unlockAudio() {
    const context = getAudioContext()

    if (!context) {
      return false
    }

    if (context.state === 'suspended') {
      try {
        await context.resume()
      } catch {
        return false
      }
    }

    return context.state === 'running' || context.state === 'suspended'
  }

  async function playSound(soundKey) {
    if (!isSoundEnabled) {
      return
    }

    const recipe = soundRecipes[soundKey]

    if (!recipe) {
      return
    }

    const context = getAudioContext()

    if (!context) {
      return
    }

    if (context.state === 'suspended') {
      try {
        await context.resume()
      } catch {
        return
      }
    }

    try {
      recipe.forEach((tone) => scheduleTone(context, tone))
    } catch {
      // Audio is optional; swallow synthesis errors.
    }
  }

  function toggleSound() {
    setIsSoundEnabled((currentValue) => {
      const nextValue = !currentValue

      if (nextValue) {
        void unlockAudio()
      }

      return nextValue
    })
  }

  return {
    isSoundEnabled,
    toggleSound,
    unlockAudio,
    playSound,
  }
}

export default useSound
