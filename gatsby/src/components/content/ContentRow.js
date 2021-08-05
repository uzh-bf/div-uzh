import React from 'react'
import { Box, Grid, Typography } from '@material-ui/core'
import { useMobileSizeCheck } from '../../hooks/MobileSizeHook'
import Hyphenated from 'react-hyphen'
import de from 'hyphenated-de'

const ContentRow = (props) => {
  return (
    <Box marginTop="40px">
      <Grid container mx="auto" spacing={3}>
        <Grid item xs={12} sm={12} md={3} lg={3}>
          <Box align={useMobileSizeCheck() ? 'left' : 'right'}>
            {props.desc}
          </Box>
        </Grid>
        <Grid item xs={12} sm={12} md={9} lg={9}>
          <Hyphenated language={de}>{props.content}</Hyphenated>
        </Grid>
      </Grid>
    </Box>
  )
}

export const TextContentRow = (props) => {
  return (
    <ContentRow
      desc={
        <Typography variant="body1">
          <b>{props.desc}</b>
        </Typography>
      }
      content={<Typography variant="body1">{props.content}</Typography>}
    />
  )
}

export default ContentRow
