"use client"

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react"

type Language = "hi" | "en"

interface LanguageContextType {
  language: Language
  toggleLanguage: () => void
  setLanguage: (lang: Language) => void
  t: (hi: string, en: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(
  undefined
)

function getSavedLanguage(): Language {
  if (typeof document === "undefined") return "hi"
  const match = document.cookie
    .split("; ")
    .find((row) => row.startsWith("language="))
    ?.split("=")[1]
  return match === "en" ? "en" : "hi"
}

export function LanguageProvider({
  children,
  initialLanguage = "hi",
}: {
  children: ReactNode
  initialLanguage?: Language
}) {
  const [language, setLanguageState] = useState<Language>(
    typeof window !== "undefined" ? getSavedLanguage() : initialLanguage
  )

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang)
    document.cookie = `language=${lang}; path=/; max-age=31536000`
  }, [])

  const toggleLanguage = useCallback(() => {
    const newLang = language === "hi" ? "en" : "hi"
    setLanguage(newLang)
  }, [language, setLanguage])

  const t = useCallback(
    (hi: string, en: string) => {
      return language === "hi" ? hi : en
    },
    [language]
  )

  return (
    <LanguageContext.Provider
      value={{ language, toggleLanguage, setLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider")
  }
  return context
}
