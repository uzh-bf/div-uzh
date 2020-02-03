import React from "react"
import { Link } from "gatsby"
import { Box, Grid, Typography } from "@material-ui/core"
import { pickColor } from "../../lib/colorPicker"

function Header(props) {
  let color = pickColor(props.title)
  return (
    <Box marginBottom="30px">
      {createBack()}
      <Grid container mx="auto" spacing="3" alignItems="flex-end" justify="bottom">
        <Grid item xs="0" sm="0" md="3" lg="3">
          <Box style={{
            background: color,
            width: "60%",
            paddingTop: "60%",
            marginLeft: "40%",
            position: "relative",

          }}/>
        </Grid>
        <Grid item xs="12" sm="12" md="9" lg="9">
          <Typography variant="h1">{props.title}</Typography>
          <Typography variant="subtitle1">{props.subtitle}</Typography>
        </Grid>
      </Grid>
    </Box>
  )
}

function createBack() {
  return (
    <Box display="flex">
      <Box flexGrow={1}/>
      <Link to="/" style={{ textDecoration: "none", color: "#000000" }}>
        <Typography variant="subtitle1"><b>&lt;</b> Zurück</Typography>
      </Link>
    </Box>
  )
}

export default Header