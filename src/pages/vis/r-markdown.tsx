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
const RMarkdown = ({ language }: Props) => {
  let title = ''
  let subtitle = ''
  let descTitle = ''
  let descContent = ''
  let contentTitle = ''

  if (language === 'en') {
    title = 'Interactive animation with R-markdown'
    subtitle = 'Animations for use in teaching and research'
    descTitle = 'Description'
    descContent =
      'By using interactive animations, the Teaching Center aims to help students consolidate their understanding of complex models. Within concrete numerical examples, they can change individual input factors and thus better recognize the interrelationships.'
    contentTitle = 'Example'
  } else {
    title = 'Interaktive Animation mit R-Markdown'
    subtitle =
      'Interaktive Animation für den Einsatz in der Lehre und Forschung'
    descTitle = 'Beschreibung'
    descContent =
      'Durch den Einsatz von interaktiven Animationen will das Teaching Center den Studierenden helfen, das Verständnis von komplexen Modellen zu festigen. Innerhalb konkreter Zahlenbeispiele können die Lernenden einzelne Inputfaktoren verändern und die Zusammenhänge so besser erkennen.'
    contentTitle = 'Beispiel'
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
          key={'rmarkdownDesc'}
        />
        <TextBlock
          color={color}
          title={contentTitle}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="m-2 shadow-md">
                <img src={'/assets/visualizations_rmarkdown_1.png'} />
              </div>
              <div className="m-2 shadow-md">
                <img src={'/assets/visualizations_rmarkdown_2.png'} />
              </div>
              <div className="m-2 shadow-md">
                <img src={'/assets/visualizations_rmarkdown_3.png'} />
              </div>
              <div className="m-2 shadow-md">
                <img src={'/assets/visualizations_rmarkdown_4.png'} />
              </div>
              <div className="m-2 shadow-md">
                <img src={'/assets/visualizations_rmarkdown_5.png'} />
              </div>
              <div className="m-2 shadow-md">
                <img src={'/assets/visualizations_rmarkdown_6.png'} />
              </div>
              <div className="m-2 shadow-md">
                <img src={'/assets/visualizations_rmarkdown_7.png'} />
              </div>
            </div>
          }
          key={'rmarkdownScreenshots'}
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
export default RMarkdown
