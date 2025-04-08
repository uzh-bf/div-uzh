import React from 'react'
import {
  EmailShareButton,
  FacebookShareButton,
  LinkedinShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from 'react-share'
import ShareIcon from './ShareIcon'

function Social({
  name,
  summary,
  language,
}: {
  name: string
  summary: string
  language: string
}) {
  const url = typeof window !== 'undefined' ? `${window.location.href}/` : ''

  return (
    <div>
      <EmailShareButton
        url={url}
        subject={
          language === 'en'
            ? `Digital visualization - ${name}`
            : `Digitale Visualisierung - ${name}`
        }
        separator={'\n'}
        body={
          language === 'en'
            ? 'In the Digital Visualization Toolbox I found the following useful tool.\nThis would be something for the next visualization.'
            : 'Im Werkzeugkasten zum Thema Digitale Visualisierung habe ich folgendes nützliches Tool entdeckt.\nDas wäre doch etwas für die nächste Visualisierung.'
        }
      >
        <ShareIcon network="email" />
      </EmailShareButton>

      <FacebookShareButton url={url} quote="">
        <ShareIcon network="facebook" />
      </FacebookShareButton>

      <LinkedinShareButton
        url={url}
        title={
          language === 'en'
            ? `Digital visualization - ${name}`
            : `Digitale Visualisierung - ${name}`
        }
        summary={summary}
        source={
          language === 'en'
            ? 'Digital visualization'
            : 'Digitale Visualisierung'
        }
      >
        <ShareIcon network="linkedin" />
      </LinkedinShareButton>

      <TwitterShareButton
        url={url}
        title={
          language === 'en'
            ? `Digital visualization - ${name}`
            : `Digitale Visualisierung - ${name}`
        }
        via="uzh_df"
        hashtags={['visualization', 'datavisualization']}
        related={['uzh_df']}
      >
        <ShareIcon network="twitter" />
      </TwitterShareButton>

      <WhatsappShareButton
        url={url}
        separator={'\n'}
        title={
          language === 'en'
            ? `That would be something for the next visualization: Digital visualization - ${name}`
            : `Das wäre doch etwas für die nächste Visualisierung: Digitale Visualisierung - ${name}`
        }
      >
        <ShareIcon network="whatsapp" />
      </WhatsappShareButton>
    </div>
  )
}

export default Social
