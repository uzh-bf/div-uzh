import { Typography } from '@material-ui/core'
import Head from 'next/head'
import React, { useState } from 'react'
import ContentRow from '../../components/content/ContentRow'
import DefaultLayout, { theme } from '../../components/DefaultLayout'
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
    subtitle = 'TODO'
    descTitle = 'TODO'
    descContent = 'TODO'
    contentTitle = 'Icons'
  } else {
    title = 'Gezeichnete Icons'
    subtitle = 'TODO'
    descTitle = 'TODO'
    descContent = 'TODO'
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
          key={descTitle}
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
          key={descTitle}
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

interface BlockProps {
  color: string
  title: string
  content: any
}
export const TextBlock = ({ title, content }: BlockProps) => {
  return (
    <ContentRow
      desc={
        <Typography variant="body1">
          <b>{title}</b>
        </Typography>
      }
      content={<div style={theme.typography.body1}>{content}</div>}
    />
  )
}

export const getStaticProps = () => {
  return { props: { language: 'de' } }
}
export default DrawnIcons
