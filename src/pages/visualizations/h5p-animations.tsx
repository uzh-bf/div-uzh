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
    subtitle = 'Animations for use in teaching and research'
    descTitle = 'Description'
    descContent =
      'The Teaching Center developed interactive files in which the students could apply what they had learned. The H5P animations thus serve to apply and reinforce the learning content'
    contentTitle = 'Example'
  } else {
    title = 'Interaktive Animation mit H5P'
    subtitle = 'Animationen für den Einsatz in der Lehre und Forschung'
    descTitle = 'Beschreibung'
    descContent =
      'Das Tea­ching Cen­ter entwickelte interaktive Dateien, in denen die Studenten das Gelernte anwenden konnten. Die H5P Animationen dienen somit der Anwendung und der Vertierfung der Lerninhalte.'
    contentTitle = 'Beispiel'
  }

  const color = pickColor(title)
  const [contactOpen, setContactOpen] = useState(false)
  const styles: React.CSSProperties = {
    overflow: 'hidden',
    width: '100%',
    height: '100%',
  }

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
            <div style={{ position: 'relative', paddingBottom: '56.25%' }}>
              <iframe
                src="https://ebook01.bf.uzh.ch/h5px/wp-admin/admin-ajax.php?action=h5p_embed&id=40"
                width="100%"
                height="100%"
                style={{
                  position: 'absolute',
                  top: '0',
                  left: '0',
                  width: '100%',
                  height: '100%',
                }}
                frameBorder="0"
                allowFullScreen={false}
                scrolling="yes"
                title="CF1 - Investitionsarten"
              ></iframe>
              <script
                src="https://ebook01.bf.uzh.ch/h5px/wp-content/plugins/h5p/h5p-php-library/js/h5p-resizer.js"
                charSet="UTF-8"
              ></script>
            </div>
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
