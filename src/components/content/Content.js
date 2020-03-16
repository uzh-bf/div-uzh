import { Box, Typography } from "@material-ui/core"
import Img from "gatsby-image"
import React from "react"
import { OutboundLink } from "gatsby-plugin-gtag-outbound"
import Share from "../social/Share"
import { pickColor } from "../../lib/colorPicker"
import { useMobileSizeCheck } from "../../hooks/MobileSizeHook"

export default function Content(props) {
  let data = props.data
  let screenshot = props.screenshot
  let isMobile = useMobileSizeCheck()
  return (
    <div>
      <Box marginBottom="10px">
        <Typography variant="body1">{data.desclong}</Typography>
      </Box>
      {alignLink(generateLink(data.link, pickColor(data.name)), isMobile)}
      <br/>
      {alignLink(<Share name={data.name} summary={data.descshort}/>, isMobile)}
      <Box marginTop="40px">
        <Img fluid={screenshot.childImageSharp.fluid}/>
      </Box>
    </div>
  )

  function generateLink(link, color) {
    return (
      <Typography variant="subtitle1">
        <OutboundLink href={link} target="_blank" rel="noopener noreferrer"
                      style={{ color: color, textDecoration: "none" }}><b>&gt;</b> Link zur Seite</OutboundLink>
      </Typography>
    )
  }

  function alignLink(link, isMobile) {
    return !isMobile ? (
        <Box display="flex">
          <Box flexGrow={1}/>
          {link}
        </Box>)
      : link
  }
}
