import { Typography } from '@material-ui/core'
import React from 'react'
import ContentRow, { ContentRowProps } from './ContentRow'

function TextContentRow({ description, content }: ContentRowProps) {
  return (
    <ContentRow
      description={
        <Typography variant="body1">
          <b>{description}</b>
        </Typography>
      }
      content={<Typography variant="body1">{content}</Typography>}
    />
  )
}

export default TextContentRow
