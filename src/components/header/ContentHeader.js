import React from "react"
import { Box, Grid, Typography } from "@material-ui/core"
import { pickColor } from "../../lib/colorPicker"

function Header(props) {
  var link = generateLink(props.link)
  return (
    <Box marginBottom="4%">
      <Grid container mx="auto" spacing="3" alignItems="flex-end" justify="bottom">
        <Grid item xs="0" sm="0" md="3" lg="3">
          <a href={props.link} target="_blank" rel="noopener noreferrer"><Box style={{
            background: pickColor(props.title),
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

function generateLink(link) {
  if (link) {
    return (<Typography variant="subtitle1"><a href={link} target="_blank"
                                               rel="noopener noreferrer">&gt; Link</a></Typography>)
  }
  return ""
}

export default Header