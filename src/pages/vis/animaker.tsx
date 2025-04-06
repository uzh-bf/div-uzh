import Head from 'next/head'
import React, { useState } from 'react'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import ContactPopup from '../../components/feedback/ContactPopup'
import Header from '../../components/header/ContentHeader'
import { getStaticPropsLanguage } from '../../lib/util'

function Animaker({ language }: { language: string }) {
  const [contactOpen, setContactOpen] = useState(false)
  const title =
    language === 'en'
      ? 'Animated video with Animaker'
      : 'Animiertes Video mit Animaker'
  const subtitle =
    language === 'en'
      ? 'Animations for use in teaching and research'
      : 'Animationen für den Einsatz in der Lehre und Forschung'
  const descTitle = language === 'en' ? 'Description' : 'Beschreibung'
  const descContent =
    language === 'en'
      ? 'In cooperation with the lecturers, the Teaching Center animated different learning contents. The interactive form of presentation serves the multimodal acquisition of the content.'
      : 'In Zusammenarbeit mit den Dozierenden, animierte das Teaching Center unterschiedliche Lerninhalte. Die interaktive Darstellungsform dient der multimodalen Aneignung der Inhalte.'
  const contentTitle = language === 'en' ? 'Screenshots' : 'Screenshots'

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
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <img
                  src="/assets/visualizations_animaker_1.png"
                  alt="Animaker visualization example 1"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_2.png"
                  alt="Animaker visualization example 2"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_3.png"
                  alt="Animaker visualization example 3"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_6.png"
                  alt="Animaker visualization example 6"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_5.png"
                  alt="Animaker visualization example 5"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_4.png"
                  alt="Animaker visualization example 4"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_7.png"
                  alt="Animaker visualization example 7"
                />
              </div>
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
export default Animaker
