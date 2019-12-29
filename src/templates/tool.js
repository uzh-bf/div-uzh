import React from "react"
import { Helmet } from "react-helmet"
import { graphql } from "gatsby"
//components
import DefaultLayout from "../components/DefaultLayout"
import ContentRow from "../components/ContentRow"
import Header from "../components/header/ContentHeader"
import pic from "../images/dummy.png"
import { Box, Typography } from "@material-ui/core"

function Tools ({ data }) {
  var tool = data.allSitePage.edges[0].node.context;
  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>{tool.name}</title>
      </Helmet>
      <DefaultLayout background="white" tag="Werkzeug">
        <Header squareColor="black" link={tool.link} title={tool.name} subtitle={tool.descshort}/>
        <ContentRow desc={createDescription(tool)} content={createContent(tool)}/>
      </DefaultLayout>
    </>
  )
}

function createDescription(tool) {
  return (
    <div>
      {createDetail("Komplexität", tool.complexity)}
      {createDetail("Platform", tool.plattform.join(", "))}
      {createDetail("Kosten", tool.pricing)}
      {createDetail("Interaktiver Output", tool.interactive)}
      {createDetail("Hochschullizenz", tool.licenceuni)}
      {createDetail("Datenstandort", tool.datalocation.join(", "))}
      {createDetail("Softwaretyp", tool.software.join(", "))}
    </div>
  )
}

function createContent(tool) {
  return (
    <div>
      <Box>
        <Typography variant="body1">{tool.desclong}</Typography>
      </Box>
      <Box marginTop="8px">
        <img src={pic} alt="Tool Screenshot" width="100%"/>
      </Box>
    </div>
  )
}

function createDetail(name, value) {
  return (
    <Box>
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