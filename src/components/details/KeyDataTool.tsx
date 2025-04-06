import { ToolPage } from '../../lib/types'
import DetailItem from '../content/DetailItem'

function KeyDataTool({
  toolpage,
  language,
}: {
  toolpage: ToolPage
  language: string
}) {
  if (language === 'en') {
    return (
      <>
        <DetailItem name="Complexity" value={toolpage.complexity} />
        {toolpage.platforms && (
          <DetailItem name="Platform" value={toolpage.platforms.join(', ')} />
        )}
        <DetailItem name="Costs" value={toolpage.pricing} />
        <DetailItem
          name="Interactive output"
          value={toolpage.interactiveOutput}
        />
        <DetailItem name="University license" value={toolpage.edulicense} />
        <DetailItem name="Data location" value={toolpage.dataLocation} />
        {toolpage.softwaretype && (
          <DetailItem
            name="Software type"
            value={toolpage.softwaretype.join(', ')}
          />
        )}
      </>
    )
  }

  return (
    <>
      <DetailItem name="Komplexität" value={toolpage.complexity} />
      {toolpage.platforms && (
        <DetailItem name="Plattform" value={toolpage.platforms.join(', ')} />
      )}
      <DetailItem name="Kosten" value={toolpage.pricing} />
      <DetailItem
        name="Interaktiver Output"
        value={toolpage.interactiveOutput}
      />
      <DetailItem name="Hochschullizenz" value={toolpage.edulicense} />
      <DetailItem name="Datenstandort" value={toolpage.dataLocation} />
      {toolpage.softwaretype && (
        <DetailItem
          name="Softwaretyp"
          value={toolpage.softwaretype.join(', ')}
        />
      )}
    </>
  )
}

export default KeyDataTool
