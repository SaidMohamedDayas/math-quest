import { useEffect, useState } from 'react'

const THEME_STORAGE_KEY = 'math-quest:theme'
const DARK_MEDIA_QUERY = '(prefers-color-scheme: dark)'

function isValidTheme(value) {
  return value === 'light' || value === 'dark' || value === 'system'
}

function getSystemTheme() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return 'dark'
  }

  return window.matchMedia(DARK_MEDIA_QUERY).matches ? 'dark' : 'light'
}

function readStoredTheme() {
  if (typeof window === 'undefined') {
    return 'system'
  }

  try {
    const storedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)

    return isValidTheme(storedTheme) ? storedTheme : 'system'
  } catch {
    return 'system'
  }
}

function writeStoredTheme(themeMode) {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, themeMode)
  } catch {
    // Ignore storage failures and keep the UI responsive.
  }
}

function useTheme() {
  const [themeMode, setThemeMode] = useState(readStoredTheme)
  const [systemTheme, setSystemTheme] = useState(getSystemTheme)
  const effectiveTheme = themeMode === 'system' ? systemTheme : themeMode

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) {
      return undefined
    }

    const mediaQueryList = window.matchMedia(DARK_MEDIA_QUERY)
    const handleChange = (event) => {
      setSystemTheme(event.matches ? 'dark' : 'light')
    }

    if (typeof mediaQueryList.addEventListener === 'function') {
      mediaQueryList.addEventListener('change', handleChange)

      return () => mediaQueryList.removeEventListener('change', handleChange)
    }

    mediaQueryList.addListener(handleChange)

    return () => mediaQueryList.removeListener(handleChange)
  }, [])

  useEffect(() => {
    writeStoredTheme(themeMode)
  }, [themeMode])

  useEffect(() => {
    if (typeof document === 'undefined') {
      return
    }

    const rootElement = document.documentElement

    if (themeMode === 'system') {
      rootElement.removeAttribute('data-theme')
    } else {
      rootElement.dataset.theme = themeMode
    }

    rootElement.style.colorScheme = effectiveTheme
  }, [effectiveTheme, themeMode])

  return {
    themeMode,
    effectiveTheme,
    setThemeMode,
  }
}

export default useTheme
