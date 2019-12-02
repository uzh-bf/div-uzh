import React from "react"
import { Helmet } from "react-helmet"
import { graphql } from "gatsby";
import { useTranslation } from "react-i18next"

//components
import Layout from "../components/layout"
import pic from "../images/dummy.png"
import { Typography, Grid, Box, Button, Card, CardContent } from "@material-ui/core";

function Tools ({ data }) {
  var { t } = useTranslation();
  var tool = data.allSitePage.edges[0].node.context;
  return (
    <Layout background="white">
      <Helmet>
        <meta charSet="utf-8" />
        <title>{ tool.name }</title>
      </Helmet>
      <Box style={{ background:"white", width:"90%", height:"90%" }}>
        BACK
        <Grid container justifyAlignment="center" mx="auto" spacing="3">
          <Grid item xs="0" sm="0" md="2" lg="2">
            <Box style={{ background:"black", width:"100%", paddingTop:"100%", position:"relative" }}></Box>
          </Grid>
          <Grid item xs="12" sm="12" md="10" lg="10">
            <Button href={ tool.link } color="secondary" fullWidth="true" variant="contained">Link</Button>
            { tool.name } <br/>
            { t(tool.descshort) }
          </Grid>
          <Grid item xs="12" sm="12" md="2" lg="2">
              { createDetail(t("complexity"), t(tool.complexity)) }
              { createDetail(t("platform"), t(tool.plattform.join(", "))) }
              { createDetail(t("pricing"), t(tool.pricing)) }
              { createDetail(t("interactive"), t(tool.interactive)) }
              { createDetail(t("unilicense"), t(tool.licenceuni)) }
              { createDetail(t("datalocation"), t(tool.datalocation.join(", "))) }
              { createDetail(t("softwaretype"), t(tool.software.join(", "))) }
              { createDetail(t("license"), t(tool.licence)) }
          </Grid>
          <Grid item xs="12" sm="12" md="10" lg="10">
            <Box>
              <Typography variant="body1">{ t(tool.desclong) }</Typography>
            </Box>
            <Box marginTop="8px">
              <img src={ pic } alt="Tool Screenshot" width="100%"/>                
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Layout>
  )
}

function createDetail(name, value) {
  return (
    <Box align="right">
      <Typography variant="body1"><b>{ name }</b></Typography>
      <Typography variant="body1">{ value }</Typography>
      <br/>
    </Box>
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