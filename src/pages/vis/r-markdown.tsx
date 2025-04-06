import Head from 'next/head'
import React, { useState } from 'react'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import ContactPopup from '../../components/feedback/ContactPopup'
import Header from '../../components/header/ContentHeader'
import { getStaticPropsLanguage } from '../../lib/util'

const RMarkdown = ({ language }: { language: string }) => {
  const [contactOpen, setContactOpen] = useState(false)
  const title = language === 'en' ? 'R-markdown' : 'R-Markdown'
  const subtitle =
    language === 'en'
      ? 'Animations for use in teaching and research'
      : 'Animationen für den Einsatz in der Lehre und Forschung'
  const descTitle = language === 'en' ? 'Description' : 'Beschreibung'
  const descContent =
    language === 'en'
      ? 'By using interactive animations, the Teaching Center aims to help students consolidate their understanding of complex models. Within concrete numerical examples, they can change individual input factors and thus better recognize the interrelationships.'
      : 'Durch den Einsatz von interaktiven Animationen will das Teaching Center den Studierenden helfen, das Verständnis von komplexen Modellen zu festigen. Innerhalb konkreter Zahlenbeispiele können die Lernenden einzelne Inputfaktoren verändern und die Zusammenhänge so besser erkennen.'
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
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_1.png"
                  alt="R Markdown visualization example 1"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_2.png"
                  alt="R Markdown visualization example 2"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_3.png"
                  alt="R Markdown visualization example 3"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_4.png"
                  alt="R Markdown visualization example 4"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_5.png"
                  alt="R Markdown visualization example 5"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_6.png"
                  alt="R Markdown visualization example 6"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_7.png"
                  alt="R Markdown visualization example 7"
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
export default RMarkdown
