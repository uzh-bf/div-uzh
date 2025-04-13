import { MDXRemoteSerializeResult } from 'next-mdx-remote'
import pickColor from '../../lib/colorPicker'
import { Blogpost } from '../../lib/types'
import ContentRow from '../content/ContentRow'
import LunchtalkContent from './LunchtalkContent'
import LunchtalkDescription from './LunchtalkDescription'

function Lunchtalk({
  source,
  talk,
  messages,
}: {
  source: MDXRemoteSerializeResult
  talk: Blogpost
  messages: Record<string, any>
}) {
  const color = pickColor('Lunchtalks')

  return (
    <ContentRow
      key={talk.title}
      description={<LunchtalkDescription talk={talk} />}
      content={
        <LunchtalkContent
          talk={talk}
          source={source}
          color={color}
          messages={messages}
        />
      }
    />
  )
}

export default Lunchtalk
