import Head from 'next/head'
import React, { useState } from 'react'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import ContactPopup from '../../components/feedback/ContactPopup'
import Header from '../../components/header/ContentHeader'
import { getStaticPropsLanguage } from '../../lib/util'

function H5PAnimations({ language }: { language: string }) {
  const [contactOpen, setContactOpen] = useState(false)
  const title = language === 'en' ? 'H5P Animations' : 'H5P Animationen'
  const subtitle =
    language === 'en'
      ? 'Animations for use in teaching and research'
      : 'Animationen für den Einsatz in der Lehre und Forschung'
  const descTitle = language === 'en' ? 'Description' : 'Beschreibung'
  const descContent =
    language === 'en'
      ? 'The Teaching Center developed interactive files in which the students could apply what they had learned. The H5P animations thus serve to apply and reinforce the learning content.'
      : 'Das Teaching Center entwickelte interaktive Dateien, in denen die Studenten das Gelernte anwenden konnten. Die H5P Animationen dienen somit der Anwendung und der Vertiefung der Lerninhalte.'
  const contentTitle = language === 'en' ? 'Example' : 'Beispiel'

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
          showBackButton
          title={title}
          subtitle={subtitle}
          language={language}
        />
        <TextBlock title={descTitle} content={descContent} />
        <TextBlock
          title={contentTitle}
          content={
            <div style={{ position: 'relative', paddingBottom: '56.25%' }}>
              <iframe
                src="https://ebook01.bf.uzh.ch/h5px/wp-admin/admin-ajax.php?action=h5p_embed&id=3"
                style={{
                  position: 'absolute',
                  top: '0',
                  left: '0',
                  width: '100%',
                  height: '100%',
                }}
                frameBorder="0"
                allowFullScreen={false}
                scrolling="no"
                title="CF1 - Investitionsarten"
              />
              <script src="https://ebook01.bf.uzh.ch/h5px/wp-content/plugins/h5p/h5p-php-library/js/h5p-resizer.js" />
            </div>
          }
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

export const getStaticProps = getStaticPropsLanguage
export default H5PAnimations
