import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react'
import { localize, type Language } from './i18n/messages'
import { ui } from './i18n/ui'

type Theme = 'dark' | 'light'
const strings = { en: localize(ui, 'en'), tr: localize(ui, 'tr') }

function readPreference(key: string) {
  try {
    return localStorage.getItem('techniclab.' + key)
  } catch {
    return null
  }
}

function savePreference(key: string, value: string) {
  try {
    localStorage.setItem('techniclab.' + key, value)
  } catch {
    /* Storage may be disabled. */
  }
}

type Settings = {
  language: Language
  theme: Theme
  setLanguage: (language: Language) => void
  setTheme: (theme: Theme) => void
  ui: typeof strings.en
}
const Preferences = createContext<Settings | null>(null)

export function PreferencesProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() =>
    readPreference('language') === 'tr' ? 'tr' : 'en',
  )
  const [theme, setTheme] = useState<Theme>(() => (readPreference('theme') === 'light' ? 'light' : 'dark'))
  useLayoutEffect(() => {
    document.documentElement.lang = language
    savePreference('language', language)
  }, [language])
  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', getComputedStyle(document.documentElement).getPropertyValue('--bg').trim())
    savePreference('theme', theme)
  }, [theme])
  return (
    <Preferences.Provider value={{ language, theme, setLanguage, setTheme, ui: strings[language] }}>
      {children}
    </Preferences.Provider>
  )
}

export function usePreferences() {
  const settings = useContext(Preferences)
  if (!settings) throw new Error('PreferencesProvider is required')
  return settings
}
