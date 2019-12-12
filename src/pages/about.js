import React from "react"
import { Helmet } from "react-helmet"

//internationalization
import "../i18n"

//components
import Layout from "../components/layout"
import Header from "../components/header/ContentHeader"
import { Typography, Grid, Box } from "@material-ui/core";

function Index() {
  return (
    <Layout background="white">
      <Helmet>
          <meta charSet="utf-8" />
          <title>Über div</title>
      </Helmet>
      <Box style={{ width:"90%", height:"90%" }}>
        <Header squareColor="green" title="Über das Projekt" subtitle="Digitale Visualisierung zur Verbesserung der Hochschullehre"/>
      </Box>

      <Grid container justifyAlignment="center" mx="auto" spacing="3">
          <Grid item xs="12" sm="12" md="2" lg="2">
              <Typography variant="body1"><b>Projektübersicht</b></Typography>
          </Grid>
          <Grid item xs="12" sm="12" md="10" lg="10">
            <Typography variant="body1">TEXT</Typography>
          </Grid>
        </Grid>
    </Layout>
  )
}

export default Index