import { Typography } from '@material-ui/core'
import React from 'react'
import useTheme from '../../lib/useTheme'
import ContentRow from './ContentRow'

function TextBlock({
  title,
  content,
}: {
  title: string
  content: React.ReactNode
}) {
  const theme = useTheme()

  return (
    <ContentRow
      description={
        <Typography variant="body1">
          <b>{title}</b>
        </Typography>
      }
      content={<div style={theme.typography.body1}>{content}</div>}
    />
  )
}

export default TextBlock
