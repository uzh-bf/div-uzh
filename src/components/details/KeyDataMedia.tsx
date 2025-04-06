import { MediaPage } from '../../lib/types'
import DetailItem from '../content/DetailItem'

const KeyDataMedia = ({
  mediapage,
  language,
}: {
  mediapage: MediaPage
  language: string
}) => {
  if (language === 'en') {
    return (
      <div>
        <DetailItem name="Media type" value={mediapage.mediatype} />
        <DetailItem name="Style" value={mediapage.style} />
        <DetailItem name="Selection" value={mediapage.selection} />
        <DetailItem name="Costs" value={mediapage.pricing} />
        <DetailItem name="License" value={mediapage.license} />
      </div>
    )
  }

  return (
    <div>
      <DetailItem name="Medientyp" value={mediapage.mediatype} />
      <DetailItem name="Stil" value={mediapage.style} />
      <DetailItem name="Auswahl" value={mediapage.selection} />
      <DetailItem name="Kosten" value={mediapage.pricing} />
      <DetailItem name="Lizenz" value={mediapage.license} />
    </div>
  )
}

export default KeyDataMedia
