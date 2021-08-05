import { ThemeProvider } from '@material-ui/core/styles'
import Head from 'next/head'
import React from 'react'
import DefaultLayout, { theme } from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import IconsView from '../components/icons/IconsView'

interface UZHIconsProps {
  language: string
}
const UZH_Icons = ({ language }: UZHIconsProps) => {
  let title = ''
  let subtitle = ''

  if (language === 'en') {
    title = 'Icons'
    subtitle = 'Icons for use in teaching and research'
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
          <Header
            title={title}
            subtitle={subtitle}
            showBackButton="false"
            language={language}
          />
          <IconsView language={language} />
        </ThemeProvider>
      </DefaultLayout>
    </>
  )
}

export default UZH_Icons
export const getStaticProps = () => {
  return { props: { language: 'de' } }
}
