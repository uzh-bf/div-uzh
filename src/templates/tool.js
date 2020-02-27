import React from "react"
import { Helmet } from "react-helmet"
import { graphql } from "gatsby"
import Img from "gatsby-image"
//components
import DefaultLayout from "../components/DefaultLayout"
import { OutboundLink } from "gatsby-plugin-google-analytics"
import ContentRow from "../components/ContentRow"
import Header from "../components/header/ContentHeader"
import { Box, Typography } from "@material-ui/core"
import { pickColor } from "../lib/colorPicker"
import { useMobileSizeCheck } from "../hooks/MobileSizeHook"

function Tools({ data }) {
  let tool = data.allSitePage.edges[0].node.context
  let link = generateLink(tool.link, pickColor(tool.name))
  let { node } = data.screenshot.edges.find(({ node }) => node.name === tool.name)

  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>{tool.name}</title>
      </Helmet>
      <DefaultLayout background="white" tag="Werkzeuge">
        <Header squareColor="black" link={tool.link} title={tool.name} subtitle={tool.descshort}/>
        <ContentRow desc={createDescription(tool)} content={createContent(tool, node, link, useMobileSizeCheck())}/>
      </DefaultLayout>
    </>
  )
}

function createDescription(tool) {
  return (
    <div>
      {createDetail("Komplexität", tool.complexity)}
      {createDetail("Plattform", tool.plattform.join(", "))}
      {createDetail("Kosten", tool.pricing)}
      {createDetail("Interaktiver Output", tool.interactive)}
      {createDetail("Hochschullizenz", tool.licenceuni)}
      {createDetail("Datenstandort", tool.datalocation.join(", "))}
      {createDetail("Softwaretyp", tool.software.join(", "))}
    </div>
  )
}

function createContent(tool, { screenshot }, link, isMobile) {
  return (
    <div>
      <Box marginBottom="10px">
        <Typography variant="body1">{tool.desclong}</Typography>
      </Box>
      {alignLink(link, isMobile)}
      <Box marginTop="40px">
        <Img fluid={screenshot.childImageSharp.fluid}/>
      </Box>
    </div>
  )
}

function createDetail(name, value) {
  return (
    <Box>
      <Typography variant="body1"><b>{name}</b></Typography>
      <Typography variant="body1">{value}</Typography>
      <br/>
    </Box>
  )
}

function generateLink(link, color) {
  return (
    <Typography variant="subtitle1">
      <OutboundLink href={link} target="_blank" rel="noopener noreferrer"
                    style={{ color: color, textDecoration: "none" }}><b>&gt;</b> Link zur Seite</OutboundLink>
    </Typography>
  )
}

function alignLink(link, isMobile) {
  return !isMobile ? (
      <Box display="flex">
        <Box flexGrow={1}/>
        {link}
      </Box>)
    : link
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