import React from "react"
import { Link } from "gatsby"
import { useTranslation } from "react-i18next"

import uzh_logo from "../../images/uzh.jpg"
import swissuni_logo from "../../images/swissuni.jpg"
import { Grid, Typography, Box } from "@material-ui/core";
//TODO add to translation
/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
function PageFooter (props) {
  const { t } = useTranslation()
  return (
    <Box paddingTop='20px' paddingBottom="20px">
      <Grid container justifyAlignment="flex-start" mx="auto" spacing="3" alignItems="center" justify="center">
        <Grid item xs="12" sm="6" md="3" lg="3">
          <Typography><b>Die Partner</b></Typography>
          <a href="https://www.uzh.ch"><img src={ uzh_logo } alt="UZH Logo" width="60%" maxHeight="100%"/></a>
        </Grid>
        <Grid item xs="12" sm="6" md="3" lg="3">
        <a href="https://www.swissuniversities.ch"><img src={ swissuni_logo } alt="Swissuniversities" width="60%" maxHeight="100%"/></a>
        </Grid>
        <Grid item xs="12" sm="6" md="3" lg="3">
          <Typography><b>Das Projekt</b></Typography>
          <Typography>Das Projekt Digitale Visualisierung zur Verbesserung der Hochschullehre wurde durch das UZH Institut für Banking und Finance (IBF) durchgeführt. Swissuniversities hat das Projekt mitfinanziert.</Typography>
        </Grid>
        <Grid item xs="12" sm="6" md="3" lg="3">
          <Typography><b>Der Aufbau</b></Typography>
          <Link to="/"><Typography>{ t("toolbox") }</Typography></Link>
          <Link to="/lunchtalks"><Typography>{ t("lunchtalks") }</Typography></Link>
          <Link to="/about"><Typography>{ t("about") }</Typography></Link>
        </Grid>
      </Grid>  
    </Box>
  )
}

export default PageFooter