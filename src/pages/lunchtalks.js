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
          <title>Lunchtalks</title>
      </Helmet>
      <Box style={{ width:"90%", height:"90%" }}>
        <Header squareColor="red" title="Lunchtalks" subtitle="Aufzeichnungen der Lunchtalks zum Thema Digitale Visualisierung im Oktober 2019"/>
      </Box>
    </Layout>
  )
}

export default Index