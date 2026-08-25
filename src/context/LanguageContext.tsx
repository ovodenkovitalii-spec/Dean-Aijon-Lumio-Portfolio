import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { type Language, type TranslationContent, translations } from '../i18n/translations'

type LanguageContextValue = {
  language: Language
  t: TranslationContent
  setLanguage: (language: Language) => void
  toggleLanguage: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function getInitialLanguage(): Language {
  try {
    const stored = localStorage.getItem('language')
    if (stored === 'en' || stored === 'fil') return stored
  } catch {
    /* ignore */
  }
  return 'en'
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => getInitialLanguage())

  const setLanguage = useCallback((next: Language) => {
    setLanguageState(next)
  }, [])

  const toggleLanguage = useCallback(() => {
    setLanguageState((prev) => (prev === 'en' ? 'fil' : 'en'))
  }, [])

  useEffect(() => {
    document.documentElement.lang = language === 'fil' ? 'fil' : 'en'
    try {
      localStorage.setItem('language', language)
    } catch {
      /* ignore */
    }
  }, [language])

  const value = useMemo(
    () => ({
      language,
      t: translations[language],
      setLanguage,
      toggleLanguage,
    }),
    [language, setLanguage, toggleLanguage],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider')
  }
  return context
}
