import * as React from 'react'
import { enMessages } from './en'
import { idMessages } from './id'
import type { Locale, UiMessages } from './types'

export type { Locale, UiMessages }

const LOCALE_STORAGE_KEY = 'locale'
const LOCALE_CHANGE_EVENT = 'portfolio-locale-change'

const MESSAGES: Record<Locale, UiMessages> = {
  en: enMessages,
  id: idMessages,
}

export function getMessages(locale: Locale): UiMessages {
  return MESSAGES[locale]
}

interface LocaleContextValue {
  locale: Locale
  setLocale: (next: Locale) => void
  toggleLocale: () => void
  t: UiMessages
}

const LocaleContext = React.createContext<LocaleContextValue>({
  locale: 'en',
  setLocale: () => {},
  toggleLocale: () => {},
  t: enMessages,
})

// Provides EN/ID locale state synced with localStorage without SSR hydration mismatch
export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const [locale, setLocaleState] = React.useState<Locale>('en')

  React.useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCALE_STORAGE_KEY)
      if (saved === 'en' || saved === 'id') {
        setLocaleState(saved)
        document.documentElement.lang = saved
      }
    } catch {
      // Ignore localStorage errors
    }

    const handleCustom = (e: Event) => {
      const next = (e as CustomEvent<Locale>).detail
      setLocaleState(next)
      document.documentElement.lang = next
    }

    const handleStorage = (e: StorageEvent) => {
      if (e.key === LOCALE_STORAGE_KEY && (e.newValue === 'en' || e.newValue === 'id')) {
        setLocaleState(e.newValue)
        document.documentElement.lang = e.newValue
      }
    }

    window.addEventListener(LOCALE_CHANGE_EVENT, handleCustom)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener(LOCALE_CHANGE_EVENT, handleCustom)
      window.removeEventListener('storage', handleStorage)
    }
  }, [])

  const setLocale = React.useCallback((next: Locale) => {
    setLocaleState(next)
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next
    }
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, next)
    } catch {
      // Ignore
    }
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent(LOCALE_CHANGE_EVENT, { detail: next }))
    }
  }, [])

  const toggleLocale = React.useCallback(() => {
    setLocale(locale === 'en' ? 'id' : 'en')
  }, [locale, setLocale])

  const value = React.useMemo<LocaleContextValue>(
    () => ({
      locale,
      setLocale,
      toggleLocale,
      t: MESSAGES[locale],
    }),
    [locale, setLocale, toggleLocale],
  )

  return React.createElement(LocaleContext.Provider, { value }, children)
}

export function useLocale(): LocaleContextValue {
  return React.useContext(LocaleContext)
}
