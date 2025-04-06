import { Typography } from '@material-ui/core'
import React from 'react'
import ContentRow, { ContentRowProps } from './ContentRow'

function ElementContentRow({ description, content }: ContentRowProps) {
  return (
    <ContentRow
      description={
        <Typography variant="body1">
          <b>{description}</b>
        </Typography>
      }
      content={content}
    />
  )
}

export default ElementContentRow
