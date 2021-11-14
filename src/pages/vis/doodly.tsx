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
const Doodly = ({ language }: Props) => {
  let title = ''
  let subtitle = ''
  let descTitle = ''
  let descContent = ''
  let contentTitle = ''
  let videosTitle = ''

  if (language === 'en') {
    title = 'Animated video with Doodly'
    subtitle = 'Animations for use in teaching and research'
    descTitle = 'Description'
    descContent =
      'In cooperation with the lecturers, the Teaching Center animated parts of the lecture Corporate Finance. The animations serve to provide an overview of more complex sections.'
    contentTitle = 'Screenshots'
    videosTitle = 'Videos'
  } else {
    title = 'Animiertes Video mit Doodly'
    subtitle = 'Animationen für den Einsatz in der Lehre und Forschung'
    descTitle = 'Beschreibung'
    descContent =
      'In Zusammenarbeit mit den Dozierenden, animierte das Teaching Center Teilbereiche der Vorlesung Corporate Finance. Die Animationen dienen zur Überblicksverschaffung bei komplexeren Teilbereichen.'
    contentTitle = 'Screenshots'
    videosTitle = 'Videos'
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
          key={'doodlyDesc'}
        />
        <TextBlock
          color={color}
          title={videosTitle}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <video width="100%" controls={true}>
                  <source
                    src="/assets/visualizations_doodly_video_1.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
              <div>
                <video width="100%" controls={true}>
                  <source
                    src="/assets/visualizations_doodly_video_2.mp4#t=0.1"
                    type="video/mp4"
                  />
                </video>
              </div>
            </div>
          }
          key={'doodlyVideos'}
        />
        <TextBlock
          color={color}
          title={contentTitle}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <img src={'/assets/visualizations_doodly_1.png'} />
              </div>
              <div>
                <img src={'/assets/visualizations_doodly_2.png'} />
              </div>
            </div>
          }
          key={'doodlyScreenshots'}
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
export default Doodly
