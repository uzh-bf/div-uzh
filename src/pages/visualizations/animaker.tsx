import Head from 'next/head'
import React, { useState } from 'react'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import ContactPopup from '../../components/feedback/ContactPopup'
import Header from '../../components/header/ContentHeader'
import { pickColor } from '../../lib/colorPicker'

interface Props {
  language: string
}
const Animaker = ({ language }: Props) => {
  let title = ''
  let subtitle = ''
  let descTitle = ''
  let descContent = ''
  let contentTitle = ''

  if (language === 'en') {
    title = 'Animated video with Animaker'
    subtitle = 'TODO'
    descTitle = 'TODO'
    descContent = 'TODO'
    contentTitle = 'TODO'
  } else {
    title = 'Animiertes Video mit Animaker'
    subtitle = 'TODO'
    descTitle = 'TODO'
    descContent = 'TODO'
    contentTitle = 'TODO'
  }

  const color = pickColor(title)
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={subtitle} />
      </Head>
      <DefaultLayout
        background="#FFFFFF"
        tag={title}
        tagEN={title}
        language={language}
      >
        <Header
          title={title}
          subtitle={subtitle}
          showBackButton={'true'}
          language={language}
        />
        <TextBlock
          color={color}
          title={descTitle}
          content={descContent}
          key={descTitle}
        />
        <TextBlock
          color={color}
          title={contentTitle}
          content={'CONTENT'}
          key={descTitle}
        />
        <ContactPopup
          open={contactOpen}
          onClose={() => setContactOpen(false)}
          language={language}
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = () => {
  return { props: { language: 'de' } }
}
export default Animaker
