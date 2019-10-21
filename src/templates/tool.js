import React from "react"
import { Helmet } from "react-helmet"
import { graphql } from "gatsby";

//components
import Layout from "../components/layout"
import PageHeader from "../components/header/PageHeader"
import pic from "../images/dummy.png"
import { Typography, Grid, Divider, Box, Button } from "@material-ui/core";

function Tools ({ data }) {
  var tool = data.allSitePage.edges[0].node.context;
  return (
    <Layout>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{ tool.name }</title>
      </Helmet>
      <PageHeader tag="Tool" title={ tool.name } text={ tool.descshort }/>
      <Box padding="1em 0 0 0">
        <Divider/>
        <Box padding="1em 0 1em 0">
          <Grid container justifyAlignment="flex-start" mx="auto">
            <Grid item xs="12" sm="3">
              <Typography variant="body1"><b>Komplexität: </b>{ tool.complexity }</Typography>
              <Typography variant="body1"><b>Platform: </b> { tool.plattform.join(", ") }</Typography>
            </Grid>
            <Grid item xs="12" sm="3">
              <Typography variant="body1"><b>Kosten: </b>{ tool.pricing }</Typography>
              <Typography variant="body1"><b>Interaktiver Output: </b>{ tool.interactive }</Typography>
            </Grid>
            <Grid item xs="12" sm="3">
              <Typography variant="body1"><b>Hochschullizenz: </b>{ tool.licenceuni }</Typography>
              <Typography variant="body1"><b>Datenstandort: </b> { tool.datalocation.join(", ") }</Typography>
            </Grid>
            <Grid item xs="12" sm="3">
              <Typography variant="body1"><b>Softwaretyp: </b>{ tool.software.join(", ") }</Typography>
              <Typography variant="body1"><b>Lizenz: </b>{ tool.licence }</Typography>
            </Grid>
          </Grid>
        </Box>
        <Divider/>
        <Box padding="1em 0 1em 0">
          <Grid container justifyAlignment="center" mx="auto">
            <Grid item xs="12" sm="8">
              <Typography variant="body1">{ tool.desclong }</Typography>
            </Grid>
            <Grid item xs="12" sm="4">
              <Box padding="0 0 0 1em">
                <img src={ pic } alt="Tool Screenshot" width="100%"/>
                <Button href={ tool.link } color="secondary" fullWidth="true" variant="contained">Link zum Tool</Button>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Box>
    </Layout>
  )
}

export default Tools

export const query = graphql`
  query($path: String!) {
    allSitePage(filter: { path: { eq: $path }}) {
      edges {
        node {
          context {
            name
            descshort
            desclong
            complexity
            software
            plattform
            pricing
            interactive
            datalocation
            licenceuni
            licence
            link
          }
        }
      }
    }
  }
`