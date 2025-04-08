import Head from 'next/head'
import React, { useEffect, useState } from 'react'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'

function ErrorPage() {
  const [lang, setLang] = useState('de')

  useEffect(() => {
    const regexDE = new RegExp('/de', 'g')
    const regexEN = new RegExp('/en', 'g')
    const currentPath = window.location.pathname

    if (currentPath.match(regexDE) !== null) {
      setLang('de')
    } else if (currentPath.match(regexEN) !== null) {
      setLang('en')
    }
  }, [])

  const title = lang === 'de' ? 'Seite nicht gefunden' : 'Page not found'
  const subtitle =
    lang === 'de'
      ? '404 - Diese Seite existiert nicht'
      : '404 - This page does not exist'

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
      </Head>
      <DefaultLayout
        background="#FFFFFF"
        tag={title}
        tagEN={title}
        language={lang}
      >
        <Header
          showBackButton
          title={title}
          subtitle={subtitle}
          language={lang}
        />
      </DefaultLayout>
    </>
  )
}

export default ErrorPage
