import { ToolPage } from '../../lib/types'
import useTranslations from '../../lib/useTranslations'
import DetailItem from '../content/DetailItem'

function KeyDataTool({
  toolpage,
  messages,
}: {
  toolpage: ToolPage
  messages: Record<string, any>
}) {
  const t = useTranslations({ messages })

  return (
    <>
      <DetailItem name={t('tools.complexity')} value={toolpage.complexity} />
      {toolpage.platforms && (
        <DetailItem
          name={t('tools.platforms')}
          value={toolpage.platforms.join(', ')}
        />
      )}
      <DetailItem name={t('tools.pricing')} value={toolpage.pricing} />
      <DetailItem
        name={t('tools.interactiveOutput')}
        value={toolpage.interactiveOutput}
      />
      <DetailItem name={t('tools.edulicense')} value={toolpage.edulicense} />
      <DetailItem
        name={t('tools.dataLocation')}
        value={toolpage.dataLocation}
      />
      {toolpage.softwaretype && (
        <DetailItem
          name={t('tools.softwaretype')}
          value={toolpage.softwaretype.join(', ')}
        />
      )}
    </>
  )
}

export default KeyDataTool
