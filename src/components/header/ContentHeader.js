import React from "react"
import { useTranslation } from "react-i18next"
import { Typography, Grid, Box, Button } from "@material-ui/core";

function Header(props) {
  var { t } = useTranslation()
  var link = generateLink(props.link)
  return (
    <Box marginBottom="4%">
      <Grid container mx="auto" spacing="3" alignItems="flex-end" justify="bottom">
        <Grid item xs="0" sm="0" md="2" lg="2">
          <Box style={{ background:props.squareColor, width:"100%", paddingTop:"100%", position:"relative" }}></Box>
        </Grid>
        <Grid item xs="12" sm="12" md="10" lg="10">
          { link }
          <Typography variant="h1">{ t(props.title) }</Typography>
          <Typography variant="subtitle1">{ t(props.subtitle) }</Typography>
        </Grid>
      </Grid>
    </Box>
  )
}

function generateLink(link) {
  if (link) {
    return (<Button href={ link } color="secondary" fullWidth="true" variant="contained">Link</Button>)
  }
  return ""
}

export default Header