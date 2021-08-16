import React from 'react'
import {
  EmailShareButton,
  FacebookShareButton,
  LinkedinShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from 'react-share'
import { SocialIcon } from 'react-social-icons'

interface ShareProps {
  name: string
  summary: string
  language: string
}
const Social = ({ name, summary, language }: ShareProps) => {
  const url = typeof window !== 'undefined' ? window.location.href + '/' : ''
  let shareButtons: any

  if (language === 'en') {
    shareButtons = (
      <>
        <EmailShareButton
          url={url}
          subject={'Digital visualization - ' + name}
          separator={'\n'}
          body={
            'In the Digital Visualization Toolbox I found the following useful tool.\nThis would be something for the next visualization.'
          }
        >
          <ShareIcon network="email" />
        </EmailShareButton>

        <FacebookShareButton url={url} quote={''}>
          <ShareIcon network="facebook" />
        </FacebookShareButton>

        <LinkedinShareButton
          url={url}
          title={'Digital visualization - ' + name}
          summary={summary}
          source={'Digital visualization'}
        >
          <ShareIcon network="linkedin" />
        </LinkedinShareButton>

        <TwitterShareButton
          url={url}
          title={'Digital visualization - ' + name}
          via={'uzh_bf'}
          hashtags={['visualization', 'datavisualization']}
          related={['uzh_bf']}
        >
          <ShareIcon network="twitter" />
        </TwitterShareButton>

        <WhatsappShareButton
          url={url}
          separator={'\n'}
          title={
            'That would be something for the next visualization: Digital visualization - ' +
            name
          }
        >
          <ShareIcon network="whatsapp" />
        </WhatsappShareButton>
      </>
    )
  } else {
    shareButtons = (
      <>
        <EmailShareButton
          url={url}
          subject={'Digitale Visualisierung - ' + name}
          separator={'\n'}
          body={
            'Im Werkzeugkasten zum Thema Digitale Visualisierung habe ich folgendes nützliches Tool entdeckt.\nDas wäre doch etwas für die nächste Visualisierung.'
          }
        >
          <ShareIcon network="email" />
        </EmailShareButton>

        <FacebookShareButton url={url} quote={''}>
          <ShareIcon network="facebook" />
        </FacebookShareButton>

        <LinkedinShareButton
          url={url}
          title={'Digitale Visualisierung - ' + name}
          summary={summary}
          source={'Digitale Visualisierung'}
        >
          <ShareIcon network="linkedin" />
        </LinkedinShareButton>

        <TwitterShareButton
          url={url}
          title={'Digitale Visualisierung - ' + name}
          via={'uzh_bf'}
          hashtags={['visualization', 'datavisualization']}
          related={['uzh_bf']}
        >
          <ShareIcon network="twitter" />
        </TwitterShareButton>

        <WhatsappShareButton
          url={url}
          separator={'\n'}
          title={
            'Das wäre doch etwas für die nächste Visualisierung: Digitale Visualisierung - ' +
            name
          }
        >
          <ShareIcon network="whatsapp" />
        </WhatsappShareButton>
      </>
    )
  }

  return <div>{shareButtons}</div>
}

interface ShareIconProps {
  network: string
}
const ShareIcon = ({ network }: ShareIconProps) => {
  return (
    <SocialIcon
      network={network}
      bgColor={'transparent'}
      fgColor={'#000000'}
      style={{ height: 40, width: 40 }}
    />
  )
}

export default Social
