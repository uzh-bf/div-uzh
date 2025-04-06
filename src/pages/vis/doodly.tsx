import Head from 'next/head'
import React, { useState } from 'react'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import ContactPopup from '../../components/feedback/ContactPopup'
import Header from '../../components/header/ContentHeader'
import { getStaticPropsLanguage } from '../../lib/util'

function Doodly({ language }: { language: string }) {
  const [contactOpen, setContactOpen] = useState(false)
  const title =
    language === 'en'
      ? 'Animated video with Doodly'
      : 'Animiertes Video mit Doodly'
  const subtitle =
    language === 'en'
      ? 'Animations for use in teaching and research'
      : 'Animationen für den Einsatz in der Lehre und Forschung'
  const descTitle = language === 'en' ? 'Description' : 'Beschreibung'
  const descContent =
    language === 'en'
      ? 'In cooperation with the lecturers, the Teaching Center animated parts of the lecture Corporate Finance. The animations serve to provide an overview of more complex sections.'
      : 'In Zusammenarbeit mit den Dozierenden, animierte das Teaching Center Teilbereiche der Vorlesung Corporate Finance. Die Animationen dienen zur Überblicksverschaffung bei komplexeren Teilbereichen.'
  const contentTitle = language === 'en' ? 'Screenshots' : 'Screenshots'
  const videosTitle = language === 'en' ? 'Videos' : 'Videos'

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
          title={videosTitle}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <video controls width="100%">
                  <source
                    src="/assets/visualizations_doodly_video_1.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
              <div>
                <video controls width="100%">
                  <source
                    src="/assets/visualizations_doodly_video_2.mp4#t=0.1"
                    type="video/mp4"
                  />
                </video>
              </div>
            </div>
          }
        />
        <TextBlock
          title={contentTitle}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <img
                  src="/assets/visualizations_doodly_1.png"
                  alt="Screenshot of Doodly animation showing Corporate Finance concepts"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_doodly_2.png"
                  alt="Second screenshot of Doodly animation illustrating Corporate Finance principles"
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
export default Doodly
