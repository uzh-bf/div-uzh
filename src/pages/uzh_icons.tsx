import { Theme } from '@mui/material'
import Head from 'next/head'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import IconsView from '../components/icons/IconsView'
import { getStaticPropsLanguage } from '../lib/util'

declare module '@mui/styles/defaultTheme' {
  interface DefaultTheme extends Theme {}
}

function UZHIcons({ language }: { language: string }) {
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
        <Header title={title} subtitle={subtitle} language={language} />
        <IconsView language={language} />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = getStaticPropsLanguage
export default UZHIcons
