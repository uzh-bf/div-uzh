import {
  EmailShareButton,
  FacebookShareButton,
  LinkedinShareButton,
  TwitterShareButton,
  WhatsappShareButton,
} from 'react-share'
import useTranslations from '../../lib/useTranslations'
import ShareIcon from './ShareIcon'

function Social({
  name,
  summary,
  messages,
}: {
  name: string
  summary: string
  messages: Record<string, any>
}) {
  const t = useTranslations({ messages })
  const url = typeof window !== 'undefined' ? `${window.location.href}/` : ''
  const subject = `${t('title')} - ${name}`

  return (
    <div>
      <EmailShareButton
        url={url}
        subject={subject}
        separator={'\n'}
        body={t('page.emailContent')}
      >
        <ShareIcon network="email" />
      </EmailShareButton>

      <FacebookShareButton url={url}>
        <ShareIcon network="facebook" />
      </FacebookShareButton>

      <LinkedinShareButton
        url={url}
        title={subject}
        summary={summary}
        source={t('page.digitalVisualization')}
      >
        <ShareIcon network="linkedin" />
      </LinkedinShareButton>

      <TwitterShareButton
        url={url}
        title={subject}
        via="uzh_df"
        hashtags={['visualization', 'datavisualization']}
        related={['uzh_df']}
      >
        <ShareIcon network="twitter" />
      </TwitterShareButton>

      <WhatsappShareButton
        url={url}
        separator={'\n'}
        title={`${t('page.whatsAppMessage')} - ${name}`}
      >
        <ShareIcon network="whatsapp" />
      </WhatsappShareButton>
    </div>
  )
}

export default Social
