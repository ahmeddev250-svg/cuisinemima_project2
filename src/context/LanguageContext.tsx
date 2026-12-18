"use client"

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from "react"

export type Lang = "fr" | "en" | "ar"

interface LanguageContextValue {
  lang: Lang
  isRtl: boolean
  setLang: (lang: Lang) => void
  toggleLang: () => void
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function applyDocumentLang(next: Lang) {
  document.documentElement.lang = next
  document.documentElement.dir = next === "ar" ? "rtl" : "ltr"
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fr")

  useEffect(() => {
    applyDocumentLang("fr")
  }, [])

  const setLang = useCallback((next: Lang) => {
    setLangState(next)
    applyDocumentLang(next)
  }, [])

  const toggleLang = useCallback(() => {
    const order: Lang[] = ["fr", "en", "ar"]
    const next = order[(order.indexOf(lang) + 1) % order.length]
    setLang(next)
  }, [lang, setLang])

  return (
    <LanguageContext.Provider
      value={{ lang, isRtl: lang === "ar", setLang, toggleLang }}
    >
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage(): LanguageContextValue {
  const ctx = useContext(LanguageContext)
  if (!ctx) {
    throw new Error("useLanguage must be used within a LanguageProvider")
  }
  return ctx
}
