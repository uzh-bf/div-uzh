import { ThemeProvider } from '@material-ui/core/styles'
import Head from 'next/head'
import React from 'react'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import IconsView from '../components/icons/IconsView'
import useTheme from '../lib/useTheme'
import { getStaticPropsLanguage } from '../lib/util'

function UZHIcons({ language }: { language: string }) {
  const theme = useTheme()
  const title = language === 'en' ? 'Icons' : 'Icons'
  const subtitle =
    language === 'en'
      ? 'Icons for Teaching and Research Use'
      : 'Icons für den Einsatz in der Lehre und Forschung'

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={subtitle} />
      </Head>
      <DefaultLayout
        background="#fff"
        tag={title}
        tagEN={title}
        language={language}
      >
        <ThemeProvider theme={theme}>
          <Header title={title} subtitle={subtitle} language={language} />
          <IconsView language={language} />
        </ThemeProvider>
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = getStaticPropsLanguage
export default UZHIcons
