import React from "react"
import { Helmet } from "react-helmet"
import { graphql } from "gatsby";
import { useTranslation } from "react-i18next"

//components
import Layout from "../components/layout"
import PageHeader from "../components/header/PageHeader"
import pic from "../images/dummy.png"
import { Typography, Grid, Box, Button, Card, CardContent } from "@material-ui/core";

function Tools ({ data }) {
  var { t } = useTranslation();
  var tool = data.allSitePage.edges[0].node.context;
  return (
    <Layout>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{ tool.name }</title>
      </Helmet>
      <PageHeader tag={ t("tool") } title={ tool.name } text={ t(tool.descshort) }/>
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
              { createDetail(t("complexity"), t(tool.complexity)) }
              { createDetail(t("platform"), t(tool.plattform.join(", "))) }
              { createDetail(t("pricing"), t(tool.pricing)) }
              { createDetail(t("interactive"), t(tool.interactive)) }
              { createDetail(t("unilicense"), t(tool.licenceuni)) }
              { createDetail(t("datalocation"), t(tool.datalocation.join(", "))) }
              { createDetail(t("softwaretype"), t(tool.software.join(", "))) }
              { createDetail(t("license"), t(tool.licence)) }
            </Grid>
            </CardContent></Card>
            <Box marginTop="8px">
              <Card style={{ background:"#8F507B"}}><CardContent>
                <Typography variant="body1" color="primary">{ t(tool.desclong) }</Typography>
              </CardContent></Card>
            </Box>
          </Grid>
        </Grid>
    </Layout>
  )
}

function createDetail(name, value) {
  return (
    <Grid item xs="12" sm="12" md="6">
      <Grid container justifyAlignment="flex-start" mx="auto" spacing="1">
        <Grid item xs="6" sm="6">
          <Typography variant="body1" color="primary"><b>{ name }: </b></Typography>
        </Grid>
        <Grid item xs="6" sm="6">
          <Typography variant="body1" color="primary">{ value }</Typography>
        </Grid>
      </Grid>
    </Grid>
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