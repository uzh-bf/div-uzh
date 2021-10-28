import type { AppProps } from 'next/app'
import '../globals.css'
import '../styles/fonts.css'

function App({ Component, pageProps }: AppProps) {
  return <Component {...pageProps} />
}
export default App
