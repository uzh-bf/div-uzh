import { Typography } from '@material-ui/core'
import React from 'react'
import ParsedText from '../../lib/mdxParser'
import { theme } from '../DefaultLayout'
import ContentRow from './ContentRow'

interface BlockProps {
  color: string
  index?: number
  frontMatter?: any
  title?: string
  content?: any
}
const TextBlock = ({
  color,
  index,
  frontMatter,
  title,
  content,
}: BlockProps) => {
  if (frontMatter) {
    if (!index) {
      index = 0
    }

    return (
      <ContentRow
        desc={
          <Typography variant="body1">
            <b>{frontMatter.textBlocks[index].title}</b>
          </Typography>
        }
        content={
          <div style={theme.typography.body1}>
            <ParsedText
              content={frontMatter.textBlocks[index].content}
              color={color}
            />
          </div>
        }
      />
    )
  } else {
    return (
      <ContentRow
        desc={
          <Typography variant="body1">
            <b>{title}</b>
          </Typography>
        }
        content={<div style={theme.typography.body1}>{content}</div>}
      />
    )
  }
}

export default TextBlock
