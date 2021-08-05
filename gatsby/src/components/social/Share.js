import {
  EmailShareButton,
  FacebookShareButton,
  LinkedinShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from 'react-share'
import React from 'react'
import { SocialIcon } from 'react-social-icons'

export default function Social(props) {
  let name = props.name
  let url = typeof window !== 'undefined' ? window.location.href + '/' : ''
  return (
    <>
      <EmailShareButton
        url={url}
        subject={'Digitale Visualisierung - ' + name}
        separator={'\n'}
        body={
          'Im Werkzeugkasten zum Thema Digitale Visualisierung habe ich folgendes nützliches Tool entdeckt.\nDas wäre doch etwas für die nächste Visualisierung.'
        }
      >
        {shareIcon('email')}
      </EmailShareButton>

      <FacebookShareButton url={url} quote={''}>
        {shareIcon('facebook')}
      </FacebookShareButton>

      <LinkedinShareButton
        url={url}
        title={'Digitale Visualisierung - ' + name}
        summary={props.summary}
        source={'Digitale Visualisierung'}
      >
        {shareIcon('linkedin')}
      </LinkedinShareButton>

      <TwitterShareButton
        url={url}
        title={'Digitale Visualisierung - ' + name}
        via={'uzh_bf'}
        hashtags={['visualization', 'datavisualization']}
        related={['uzh_bf']}
      >
        {shareIcon('twitter')}
      </TwitterShareButton>

      <WhatsappShareButton
        url={url}
        separator={'\n'}
        title={
          'Das wäre doch etwas für die nächste Visualisierung: Digitale Visualisierung - ' +
          name
        }
      >
        {shareIcon('whatsapp')}
      </WhatsappShareButton>
    </>
  )

  function shareIcon(network) {
    return (
      <SocialIcon
        network={network}
        bgColor={'transparent'}
        fgColor={'#000000'}
        style={{ height: 40, width: 40 }}
      />
    )
  }
}
