import React from "react"
import { Link } from "gatsby"
import { Box, Grid, Typography } from "@material-ui/core"
import { pickColor } from "../../lib/colorPicker"
import { useMobileSizeCheck } from "../../hooks/MobileSizeHook"

function Header(props) {
  let color = pickColor(props.title)
  let link = generateLink(props.link, color)
  return (
    <Box marginBottom="30px">
      <Box marginBottom="25px">
        {useMobileSizeCheck() ? null : createBack()}
      </Box>
      <Grid container mx="auto" spacing="3" alignItems="flex-end" justify="bottom">
        <Grid item xs="0" sm="0" md="3" lg="3">
          <a href={props.link} target="_blank" rel="noopener noreferrer"><Box style={{
            background: color,
            width: "100%",
            paddingTop: "100%",
            position: "relative",
          }}/></a>
        </Grid>
        <Grid item xs="12" sm="12" md="9" lg="9">
          {link}
          <Typography variant="h1">{props.title}</Typography>
          <Typography variant="subtitle1">{props.subtitle}</Typography>
        </Grid>
      </Grid>
    </Box>
  )
}

function generateLink(link, color) {
  if (link) {
    return (
      <Typography variant="subtitle1" style={{ fontSize: "1.7em" }}>
        <a href={link} target="_blank" rel="noopener noreferrer"
           style={{ color: color, textDecoration: "none" }}><b>&gt;</b> Link</a>
      </Typography>
    )
  }
  return ""
}

function createBack() {
  return (
    <Link to="/" style={{ fontSize: "1.7em", textDecoration: "none", color: "#000000" }}>
      <Typography variant="subtitle1">&lt;</Typography>
    </Link>
  )
}

export default Header