import { Box, Grid, Typography } from '@material-ui/core'
import de from 'hyphenated-de'
import React from 'react'
import Hyphenated from 'react-hyphen'
import { useMobileSizeCheck } from '../../hooks/MobileSizeHook'

interface ContentRowProps {
  desc: any
  content: any
}
const ContentRow = ({ desc, content }: ContentRowProps) => {
  return (
    <Box marginTop="40px">
      <Grid container spacing={3}>
        <Grid item xs={12} sm={12} md={3} lg={3}>
          <Box style={{ textAlign: useMobileSizeCheck() ? 'left' : 'right' }}>
            {desc}
          </Box>
        </Grid>
        <Grid item xs={12} sm={12} md={9} lg={9}>
          <Hyphenated language={de}>{content}</Hyphenated>
        </Grid>
      </Grid>
    </Box>
  )
}

export const TextContentRow = ({ desc, content }: ContentRowProps) => {
  return (
    <ContentRow
      desc={
        <Typography variant="body1">
          <b>{desc}</b>
        </Typography>
      }
      content={<Typography variant="body1">{content}</Typography>}
    />
  )
}

export const ElementContentRow = ({ desc, content }: ContentRowProps) => {
  return (
    <ContentRow
      desc={
        <Typography variant="body1">
          <b>{desc}</b>
        </Typography>
      }
      content={content}
    />
  )
}

export default ContentRow
