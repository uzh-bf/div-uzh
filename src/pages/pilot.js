import React from "react"
import { Helmet } from "react-helmet"

//internationalization
import "../i18n"

//components
import Layout from "../components/layout"
import { Typography, Grid, Box } from "@material-ui/core";

function Index() {
  return (
    <Layout background="white">
      <Helmet>
          <meta charSet="utf-8" />
          <title>Pilot</title>
      </Helmet>
      <Box style={{ width:"90%", height:"90%" }}>
        
      </Box>
    </Layout>
  )
}

export default Index