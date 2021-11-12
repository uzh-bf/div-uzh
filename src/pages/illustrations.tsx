import Head from 'next/head'
import React from 'react'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'

interface IllustrationsProps {
  language: string
}
const Illustrations = ({ language }: IllustrationsProps) => {
  let title = ''
  let subtitle = ''

  if (language === 'en') {
    title = 'Illustrations'
    subtitle = 'Description Text'
  } else {
    title = 'Illustrationen'
    subtitle = 'Beschreibung Text'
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
        <Header
          title={title}
          subtitle={subtitle}
          showBackButton="false"
          language={language}
        />
      </DefaultLayout>
    </>
  )
}

export default Illustrations
export const getStaticProps = () => {
  return { props: { language: 'de' } }
}
