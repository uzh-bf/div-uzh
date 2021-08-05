import Head from 'next/head'
import React, { useEffect, useState } from 'react'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'

function error404() {
  let title = ''
  let subtitle = ''
  const [lang, setLang] = useState('de')
  const regexDE = new RegExp('/de', 'g')
  const regexEN = new RegExp('/en', 'g')

  useEffect(() => {
    const currentPath = window.location.pathname
    if (currentPath.match(regexDE) !== null) {
      setLang('de')
    } else if (currentPath.match(regexEN) !== null) {
      setLang('en')
    }
  })

  if (lang === 'de') {
    title = 'Seite nicht gefunden'
    subtitle = '404 - Diese Seite existiert nicht'
  } else {
    title = 'Page not found'
    subtitle = '404 - This page does not exist'
  }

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
          title={title}
          subtitle={subtitle}
          showBackButton="true"
          language={lang}
        />
      </DefaultLayout>
    </>
  )
}

export default error404
