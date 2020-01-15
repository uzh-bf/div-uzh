import React from "react"
import { Helmet } from "react-helmet"
import { graphql } from "gatsby"
import Img from "gatsby-image"
//components
import DefaultLayout from "../components/DefaultLayout"
import ContentRow from "../components/ContentRow"
import Header from "../components/header/ContentHeader"
import { Box, Typography } from "@material-ui/core"

function Tools ({ data }) {
  let tool = data.allSitePage.edges[0].node.context
  let { node } = data.screenshot.edges.find(({ node }) => node.name === tool.name)

  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>{tool.name}</title>
      </Helmet>
      <DefaultLayout background="white" tag="Werkzeuge">
        <Header squareColor="black" link={tool.link} title={tool.name} subtitle={tool.descshort}/>
        <ContentRow desc={createDescription(tool)} content={createContent(tool, node)}/>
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

function createContent(tool, { screenshot }) {
  return (
    <div>
      <Box>
        <Typography variant="body1">{tool.desclong}</Typography>
      </Box>
      <Box marginTop="8px">
        <Img fluid={screenshot.childImageSharp.fluid}/>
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
            link
          }
        }
      }
    }
    screenshot: allToolsJson {
      edges {
        node {
          name
          screenshot {
            childImageSharp {
              fluid {
                ...GatsbyImageSharpFluid
              }
            }
          }
        }
      }
    }
  }  
`