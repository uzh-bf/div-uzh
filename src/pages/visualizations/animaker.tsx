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
    subtitle = 'Animations for use in teaching and research'
    descTitle = 'Description'
    descContent =
      'In cooperation with the lecturers, the Teaching Center animated different learning contents. The interactive form of presentation serves the multimodal acquisition of the content.'
    contentTitle = 'Screenshots'
  } else {
    title = 'Animiertes Video mit Animaker'
    subtitle = 'Animationen für den Einsatz in der Lehre und Forschung'
    descTitle = 'Beschreibung'
    descContent =
      'In Zusammenarbeit mit den Dozierenden, animierte das Teaching Center unterschiedliche Lerninhalte. Die interaktive Darstellungsform dient der multimodalen Aneignung der Inhalte.'
    contentTitle = 'Screenshots'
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
          key={'animakerDesc'}
        />
        <TextBlock
          color={color}
          title={contentTitle}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <img src={'/assets/visualizations_animaker_1.png'} />
              </div>
              <div>
                <img src={'/assets/visualizations_animaker_2.png'} />
              </div>
              <div>
                <img src={'/assets/visualizations_animaker_3.png'} />
              </div>
              <div>
                <img src={'/assets/visualizations_animaker_6.png'} />
              </div>
              <div>
                <img src={'/assets/visualizations_animaker_5.png'} />
              </div>
              <div>
                <img src={'/assets/visualizations_animaker_4.png'} />
              </div>
              <div>
                <img src={'/assets/visualizations_animaker_7.png'} />
              </div>
            </div>
          }
          key={'animakerScreenshots'}
        />
        {/* // TODO: add videos */}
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
