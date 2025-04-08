import { Grid, Typography } from '@material-ui/core'
import React from 'react'
import ParsedText from '../../lib/mdxParser'
import useTheme from '../../lib/useTheme'

function ColumnBlock({
  content,
  color,
}: {
  content: {
    title: string
    link?: string | null
    description: string
  }
  color: string
}) {
  const theme = useTheme()

  return (
    <Grid container spacing={2}>
      <Grid item key={content.title}>
        <Typography variant="body1">
          <b>{content.title}</b>{' '}
        </Typography>
        {content.link != null ? (
          <Grid item key={`${content.title}content`}>
            <div style={theme.typography.body1}>
              <ParsedText content={content.description} />
              <a
                href={content.link}
                style={{
                  color,
                  textDecoration: 'none',
                  cursor: 'pointer',
                  fontSize: 17,
                }}
              >
                <b>&gt;</b> Link
              </a>
            </div>
          </Grid>
        ) : (
          <Grid item key={`${content.title}content`}>
            <Typography variant="body1">
              {content.description}
              <br />
            </Typography>
          </Grid>
        )}
      </Grid>
    </Grid>
  )
}

export default ColumnBlock
