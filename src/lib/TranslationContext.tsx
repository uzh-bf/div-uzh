import { createContext, ReactNode, useContext } from 'react'

export const DEFAULT_LANG = 'de' // default language fallback

type TranslationContextType = {
  locale: string
  messages: Record<string, any>
}

// Default values are set as fallbacks
const TranslationContext = createContext<TranslationContextType>({
  locale: DEFAULT_LANG,
  messages: {},
})

export function TranslationProvider({
  children,
  locale,
  messages,
}: {
  children: ReactNode
  locale: string
  messages: Record<string, any>
}) {
  return (
    <TranslationContext.Provider value={{ locale, messages }}>
      {children}
    </TranslationContext.Provider>
  )
}

export function useTranslationContext() {
  return useContext(TranslationContext)
}
