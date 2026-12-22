"use client"

import type React from "react"
import { createContext, useState, useEffect, useContext } from "react"
import { translationData, type Language } from "./translations-data"

type LanguageContextType = {
  language: Language
  setLanguage: (lang: Language) => void
  translations: Record<string, string>
}

const defaultLanguage: Language = "it"

// Initial context values
const LanguageContext = createContext<LanguageContextType>({
  language: defaultLanguage,
  setLanguage: () => {},
  translations: {},
})

export const LanguageProvider = ({ children }: { children: React.ReactNode }) => {
  const [language, setLanguage] = useState<Language>(defaultLanguage)
  const [translations, setTranslations] = useState<Record<string, string>>(translationData[defaultLanguage])

  // Load saved language preference from localStorage on mount
  useEffect(() => {
    const savedLanguage = localStorage.getItem("language") as Language
    if (savedLanguage && (savedLanguage === "en" || savedLanguage === "it")) {
      setLanguage(savedLanguage)
      setTranslations(translationData[savedLanguage])
    }
  }, [])

  // Update translations and save to localStorage when language changes
  useEffect(() => {
    setTranslations(translationData[language])
    localStorage.setItem("language", language)
    document.documentElement.lang = language
  }, [language])

  return <LanguageContext.Provider value={{ language, setLanguage, translations }}>{children}</LanguageContext.Provider>
}

export const useLanguage = () => useContext(LanguageContext)

export function t(key: string): string {
  const { translations } = useLanguage()
  return translations[key] || key
}
