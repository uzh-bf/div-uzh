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
const H5PAnimations = ({ language }: Props) => {
  let title = ''
  let subtitle = ''
  let descTitle = ''
  let descContent = ''
  let contentTitle = ''

  if (language === 'en') {
    title = 'Interactive animation with H5P'
    subtitle = 'TODO'
    descTitle = 'Description'
    descContent = 'TODO'
    contentTitle = 'TODO'
  } else {
    title = 'Interaktive Animation mit H5P'
    subtitle = 'TODO'
    descTitle = 'Beschreibung'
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
          key={'h5pDesc'}
        />
        <TextBlock
          color={color}
          title={contentTitle}
          content={
            <>
              <iframe
                src="https://ebook01.bf.uzh.ch/h5px/wp-admin/admin-ajax.php?action=h5p_embed&id=42"
                width="969"
                height="765"
                frameBorder="0"
                allowFullScreen={false}
                scrolling="no"
                title="CF1 - Investitionsarten"
              ></iframe>
              <script
                src="https://ebook01.bf.uzh.ch/h5px/wp-content/plugins/h5p/h5p-php-library/js/h5p-resizer.js"
                charSet="UTF-8"
              ></script>
            </>
          }
          key={'h5pDemoIframe'}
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
export default H5PAnimations
