import { StyledEngineProvider, ThemeProvider } from '@mui/material'
import { init } from '@socialgouv/matomo-next'
import type { AppProps } from 'next/app'
import { useEffect } from 'react'
import '../globals.css'
import { TranslationProvider } from '../lib/TranslationContext'
import useTheme from '../lib/useTheme'
import '../styles/fonts.css'

const MATOMO_URL = process.env.NEXT_PUBLIC_MATOMO_URL
const MATOMO_SITE_ID = process.env.NEXT_PUBLIC_MATOMO_SITE_ID

function App({ Component, pageProps }: AppProps) {
  const theme = useTheme()
  const { locale, messages } = pageProps

  useEffect(() => {
    if (MATOMO_URL && MATOMO_SITE_ID) {
      init({ url: MATOMO_URL, siteId: MATOMO_SITE_ID })
    }
  }, [])

  return (
    <StyledEngineProvider injectFirst>
      <ThemeProvider theme={theme}>
        <TranslationProvider locale={locale} messages={messages}>
          <Component {...pageProps} />
        </TranslationProvider>
      </ThemeProvider>
    </StyledEngineProvider>
  )
}
export default App
