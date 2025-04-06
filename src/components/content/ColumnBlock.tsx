import { Grid, Typography } from '@material-ui/core'
import React from 'react'
import ParsedText from '../../lib/mdxParser'
import useTheme from '../../lib/useTheme'

interface BlockContentProps {
  content: any
  color: string
}
const ColumnBlock = ({ content, color }: BlockContentProps) => {
  const theme = useTheme()

  let output = []
  output.push(
    <Grid item key={content.title}>
      <Typography variant="body1">
        <b>{content.title}</b>{' '}
      </Typography>
    </Grid>
  )
  if (content.link != null) {
    output.push(
      <Grid item key={content.title + 'content'}>
        <div style={theme.typography.body1}>
          <ParsedText content={content.description} color={color} />
          <a
            href={content.link}
            style={{
              color: color,
              textDecoration: 'none',
              cursor: 'pointer',
              fontSize: 17,
            }}
          >
            <b>&gt;</b> Link
          </a>
        </div>
      </Grid>
    )
  } else {
    output.push(
      <Grid item key={content.title + 'content'}>
        <Typography variant="body1">
          {content.description}
          <br />
        </Typography>
      </Grid>
    )
  }

  return (
    <Grid container spacing={2}>
      {output}
    </Grid>
  )
}

export default ColumnBlock
