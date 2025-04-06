import Head from 'next/head'
import React, { useState } from 'react'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import ContactPopup from '../../components/feedback/ContactPopup'
import Header from '../../components/header/ContentHeader'
import { getStaticPropsLanguage } from '../../lib/util'

function DrawnIcons({ language }: { language: string }) {
  const [contactOpen, setContactOpen] = useState(false)
  const title = language === 'en' ? 'Drawn Icons' : 'Gezeichnete Icons'
  const subtitle =
    language === 'en'
      ? 'Visualizations for simplified knowledge transfer'
      : 'Visualisierungen für eine vereinfachte Wissensvermittlung'
  const descTitle = language === 'en' ? 'Description' : 'Beschreibung'
  const descContent =
    language === 'en'
      ? 'In cooperation with the lecturers, the Teaching Center created concepts for a visual accompaniment of the learning content. These concepts were then implemented manually.'
      : 'In Zusammenarbeit mit den Dozierenden, erstellte das Teaching Center Konzepte für eine visuelle Begleitung der Lerninhalte. Diese Konzepte wurden anschiessend von Hand umgesetzt.'
  const contentTitle = language === 'en' ? 'Icons' : 'Icons'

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
                  src="/assets/visualizations_drawnicons_1.jpg"
                  alt="Drawn icon visualization 1"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_2.jpg"
                  alt="Drawn icon visualization 2"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_3.jpg"
                  alt="Drawn icon visualization 3"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_4.jpg"
                  alt="Drawn icon visualization 4"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_5.jpg"
                  alt="Drawn icon visualization 5"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_6.jpg"
                  alt="Drawn icon visualization 6"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_7.jpg"
                  alt="Drawn icon visualization 7"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_8.jpg"
                  alt="Drawn icon visualization 8"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_9.jpg"
                  alt="Drawn icon visualization 9"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_10.jpg"
                  alt="Drawn icon visualization 10"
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
export default DrawnIcons
