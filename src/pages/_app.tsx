import { init } from '@socialgouv/matomo-next'
import type { AppProps } from 'next/app'
import { useEffect } from 'react'
import '../globals.css'
import '../styles/fonts.css'

const MATOMO_URL = process.env.NEXT_PUBLIC_MATOMO_URL
const MATOMO_SITE_ID = process.env.NEXT_PUBLIC_MATOMO_SITE_ID

function App({ Component, pageProps }: AppProps) {
  useEffect(() => {
    if (MATOMO_URL && MATOMO_SITE_ID) {
      init({ url: MATOMO_URL, siteId: MATOMO_SITE_ID })
    }
  }, [])

  return <Component {...pageProps} />
}
export default App
