import { ThemeProvider } from '@material-ui/core/styles'
import Head from 'next/head'
import React from 'react'
import DefaultLayout, { theme } from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import IconsView from '../components/icons/IconsView'
import { getStaticPropsLanguage } from '../lib/util'

interface UZHIconsProps {
  language: string
}
const UZH_Icons = ({ language }: UZHIconsProps) => {
  let title = ''
  let subtitle = ''

  if (language === 'en') {
    title = 'Icons'
    subtitle = 'Icons for Teaching and Research Use'
  } else {
    title = 'Icons'
    subtitle = 'Icons für den Einsatz in der Lehre und Forschung'
  }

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
export default UZH_Icons
