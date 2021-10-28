import { Box, Typography } from '@material-ui/core'
import Img from 'gatsby-image'
import React, { useState } from 'react'
import { OutboundLink } from 'gatsby-plugin-google-gtag'
import Share from '../social/Share'
import { pickColor } from '../../lib/colorPicker'
import { useMobileSizeCheck } from '../../hooks/MobileSizeHook'
import 'react-medium-image-zoom/dist/styles.css'
import ImageZoom from './ImageZoom'

const Content = (props) => {
  const [open, setOpen] = useState(false)
  let data = props.data
  let screenshot = props.screenshot
  let isMobile = useMobileSizeCheck()
  return (
    <Box>
      <Box marginBottom="10px">
        <Typography variant="body1">{data.desclong}</Typography>
      </Box>
      {alignLink(generateLink(data.link, pickColor(data.name)), isMobile)}
      <br />
      {alignLink(<Share name={data.name} summary={data.descshort} />, isMobile)}
      <Box
        marginTop="40px"
        style={{ cursor: 'zoom-in' }}
        onClick={() => setOpen(true)}
      >
        <Img alt={'screenshot'} fluid={screenshot.childImageSharp.fluid} />
      </Box>
      <ImageZoom
        open={open}
        onClose={() => setOpen(false)}
        screenshot={screenshot}
      />
    </Box>
  )

  function generateLink(link, color) {
    return (
      <Typography variant="subtitle1">
        <OutboundLink
          href={link}
          rel="noopener noreferrer"
          target="_blank"
          style={{ color: color, textDecoration: 'none' }}
        >
          <b>&gt;</b> Link zur Seite
        </OutboundLink>
      </Typography>
    )
  }

  function alignLink(link, isMobile) {
    return !isMobile ? (
      <Box display="flex">
        <Box flexGrow={1} />
        {link}
      </Box>
    ) : (
      link
    )
  }
}

export default Content
