"use client"

import { useLanguage } from "@/contexts/language-context"

/** Shows the other language: one press switches to it. */
export default function LanguageSwitcher({ className }: { className?: string }) {
  const { language, setLanguage } = useLanguage()
  const other = language === "it" ? "en" : "it"

  return (
    <button
      type="button"
      className={className}
      lang={other}
      aria-label={other === "en" ? "Switch to English" : "Passa all'italiano"}
      onClick={() => setLanguage(other)}
    >
      {other.toUpperCase()}
    </button>
  )
}
