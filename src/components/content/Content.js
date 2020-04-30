import { Box, Typography } from "@material-ui/core"
import Img from "gatsby-image"
import React, { useState } from "react"
import { OutboundLink } from "gatsby-plugin-gtag-outbound"
import Share from "../social/Share"
import { pickColor } from "../../lib/colorPicker"
import { useMobileSizeCheck } from "../../hooks/MobileSizeHook"
import "react-medium-image-zoom/dist/styles.css"
import Modal from "@material-ui/core/Modal"
import IconButton from "@material-ui/core/IconButton"
import CloseIcon from "@material-ui/icons/Close"
import Zoom from "@material-ui/core/Zoom"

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
      <br/>
      {alignLink(<Share name={data.name} summary={data.descshort}/>, isMobile)}
      <Box marginTop="40px" style={{ cursor: "zoom-in" }} onClick={() => setOpen(true)}>
        <Img alt={"screenshot"} fluid={screenshot.childImageSharp.fluid}/>
      </Box>
      <Modal open={open} onClose={() => setOpen(false)}
             style={{ display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Zoom in={open}>
          <Box style={{ width: "90%" }}>
            <IconButton style={{ position: "absolute", right: "5px", top: "5px" }} onClick={() => setOpen(false)}>
              <CloseIcon/>
            </IconButton>
            <Box onClick={() => setOpen(false)}>
              <Img style={{ cursor: "zoom-out" }} alt={"screenshot"} fluid={screenshot.childImageSharp.fluid}/>
            </Box>
          </Box>
        </Zoom>
      </Modal>
    </Box>
  )

  function generateLink(link, color) {
    return (
      <Typography variant="subtitle1">
        <OutboundLink href={link} rel="noopener noreferrer" target="_blank"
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

export default Content
