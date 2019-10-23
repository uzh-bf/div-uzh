import React from "react"
import { Helmet } from "react-helmet"
import { graphql } from "gatsby";

//components
import Layout from "../components/layout"
import PageHeader from "../components/header/PageHeader"
import pic from "../images/dummy.png"
import { Typography, Grid, Box, Button, Card, CardContent } from "@material-ui/core";

function Tools ({ data }) {
  var tool = data.allSitePage.edges[0].node.context;
  return (
    <Layout>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{ tool.name }</title>
      </Helmet>
      <PageHeader tag="Tool" title={ tool.name } text={ tool.descshort }/>
      <Grid container justifyAlignment="center" mx="auto" spacing="1">
          <Grid item xs="12" sm="12" md="5" lg="5">
            <Card style={{ background:"#E69AC1"}}><CardContent>
              <Button href={ tool.link } color="secondary" fullWidth="true" variant="contained">Link</Button>
              <Box marginTop="8px">
                <img src={ pic } alt="Tool Screenshot" width="100%"/>                
              </Box>
            </CardContent></Card>
          </Grid>
          <Grid item xs="12" sm="12" md="7" lg="7">
            <Card style={{ background:"#DC8BB6"}}><CardContent>
            <Grid container justifyAlignment="flex-start" mx="auto" spacing="1">
              <Grid item xs="12" sm="6">
                <Typography variant="body1" color="primary"><b>Komplexität: </b>{ tool.complexity }</Typography>
              </Grid>
              <Grid item xs="12" sm="6">
                <Typography variant="body1" color="primary"><b>Platform: </b> { tool.plattform.join(", ") }</Typography>
              </Grid>
              <Grid item xs="12" sm="6">
                <Typography variant="body1" color="primary"><b>Kosten: </b>{ tool.pricing }</Typography>
              </Grid>
              <Grid item xs="12" sm="6">
                <Typography variant="body1" color="primary"><b>Interaktiver Output: </b>{ tool.interactive }</Typography>
              </Grid>
              <Grid item xs="12" sm="6">
                <Typography variant="body1" color="primary"><b>Hochschullizenz: </b>{ tool.licenceuni }</Typography>
              </Grid>
              <Grid item xs="12" sm="6">
                <Typography variant="body1" color="primary"><b>Datenstandort: </b> { tool.datalocation.join(", ") }</Typography>
              </Grid>
              <Grid item xs="12" sm="6">
                <Typography variant="body1" color="primary"><b>Softwaretyp: </b>{ tool.software.join(", ") }</Typography>
              </Grid>
              <Grid item xs="12" sm="6">
                <Typography variant="body1" color="primary"><b>Lizenz: </b>{ tool.licence }</Typography>
              </Grid>
            </Grid>
            </CardContent></Card>
            <Box marginTop="8px">
              <Card style={{ background:"#8F507B"}}><CardContent>
                <Typography variant="body1" color="primary">{ tool.desclong }</Typography>
              </CardContent></Card>
            </Box>
          </Grid>
        </Grid>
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