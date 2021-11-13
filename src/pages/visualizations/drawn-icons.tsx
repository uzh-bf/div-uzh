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
const DrawnIcons = ({ language }: Props) => {
  let title = ''
  let subtitle = ''
  let descTitle = ''
  let descContent = ''
  let contentTitle = ''

  if (language === 'en') {
    title = 'Drawn Icons'
    subtitle = 'Visualizations for simplified knowledge transfer'
    descTitle = 'Description'
    descContent =
      'In cooperation with the lecturers, the Teaching Center created concepts for a visual accompaniment of the learning content. These concepts were then implemented manually.'
    contentTitle = 'Icons'
  } else {
    title = 'Gezeichnete Icons'
    subtitle = 'Visualisierungen für eine vereinfachte Wissensvermittlung'
    descTitle = 'Beschreibung'
    descContent =
      'In Zusammenarbeit mit den Dozierenden, erstellte das Teaching Center Konzepte für eine visuelle Begleitung der Lerninhalte. Diese Konzepte wurden anschiessend von Hand umgesetzt.'
    contentTitle = 'Icons'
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
          key={'drawnIconsDescription'}
        />
        <TextBlock
          color={color}
          title={contentTitle}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <img src={'/assets/visualizations_drawnicons_1.jpg'} />
              </div>
              <div>
                <img src={'/assets/visualizations_drawnicons_2.jpg'} />
              </div>
              <div>
                <img src={'/assets/visualizations_drawnicons_3.jpg'} />
              </div>
              <div>
                <img src={'/assets/visualizations_drawnicons_4.jpg'} />
              </div>
              <div>
                <img src={'/assets/visualizations_drawnicons_5.jpg'} />
              </div>
              <div>
                <img src={'/assets/visualizations_drawnicons_6.jpg'} />
              </div>
              <div>
                <img src={'/assets/visualizations_drawnicons_7.jpg'} />
              </div>
              <div>
                <img src={'/assets/visualizations_drawnicons_8.jpg'} />
              </div>
              <div>
                <img src={'/assets/visualizations_drawnicons_9.jpg'} />
              </div>
              <div>
                <img src={'/assets/visualizations_drawnicons_10.jpg'} />
              </div>
            </div>
          }
          key={'drawnIconsImages'}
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
export default DrawnIcons
