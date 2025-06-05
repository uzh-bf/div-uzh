import { MediaPage } from '../../lib/types'
import useTranslations from '../../lib/useTranslations'
import DetailItem from '../content/DetailItem'

function KeyDataMedia({ mediapage }: { mediapage: MediaPage }) {
  const t = useTranslations()

  return (
    <div>
      <DetailItem name={t('media.mediaType')} value={mediapage.mediatype} />
      <DetailItem name={t('media.style')} value={mediapage.style} />
      <DetailItem name={t('media.selection')} value={mediapage.selection} />
      <DetailItem name={t('media.pricing')} value={mediapage.pricing} />
      <DetailItem name={t('media.license')} value={mediapage.license} />
    </div>
  )
}

export default KeyDataMedia
