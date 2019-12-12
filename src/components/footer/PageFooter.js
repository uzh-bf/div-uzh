import React from "react"
import { useTranslation } from "react-i18next"

import uzh_logo from "../../images/uzh.jpg"
import swissuni_logo from "../../images/swissuni.jpg"
import Box from '@material-ui/core/Box';
import Typography from '@material-ui/core/Typography';
import { Grid } from "@material-ui/core";
//TODO add to translation
/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
function PageFooter (props) {
  const { t } = useTranslation()
  return (
    <Grid container justifyAlignment="flex-start" mx="auto" spacing="3" alignItems="center" justify="center">
      <Grid item xs="12" md="3" sm="3"  lg="3">
        <Typography>Die Partner</Typography>
        <img src={ uzh_logo } alt="UZH Logo" width="80%" maxHeight="100%"/> 
      </Grid>
      <Grid item xs="12" md="3" sm="3"  lg="3">
        <img src={ swissuni_logo } alt="Swissuniversities" width="80%" maxHeight="100%"/> 
      </Grid>
      <Grid item xs="12" md="3" sm="3"  lg="3">
        <Typography>Das Projekt</Typography>
        <Typography>Das Projekt Digitale Visualisierung zur Verbesserung der Hochschullehre wurde durch das UZH Institut für Banking und Finance (IBF) durchgeführt. Swissuniversities hat das Projekt mitfinanziert.</Typography>
      </Grid>
      <Grid item xs="12" md="3" sm="3"  lg="3">
        <Typography>Der Aufbau</Typography>
        <Typography>Werzeugkasten</Typography>
        <Typography>Lunchtalks</Typography>
        <Typography>Pilot</Typography>
        <Typography>Über div</Typography>
      </Grid>
    </Grid>
  )
}

export default PageFooter