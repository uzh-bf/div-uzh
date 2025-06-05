import { MDXRemoteSerializeResult } from 'next-mdx-remote'
import pickColor from '../../lib/colorPicker'
import { Blogpost } from '../../lib/types'
import ContentRow from '../content/ContentRow'
import LunchtalkContent from './LunchtalkContent'
import LunchtalkDescription from './LunchtalkDescription'

function Lunchtalk({
  source,
  talk,
}: {
  source: MDXRemoteSerializeResult
  talk: Blogpost
}) {
  const color = pickColor('Lunchtalks')

  return (
    <ContentRow
      key={talk.title}
      description={<LunchtalkDescription talk={talk} />}
      content={<LunchtalkContent talk={talk} source={source} color={color} />}
    />
  )
}

export default Lunchtalk
