import React from "react"
import { Helmet } from "react-helmet"
import { graphql } from "gatsby"
import Img from "gatsby-image"
import { OutboundLink } from "gatsby-plugin-gtag-outbound"
//components
import DefaultLayout from "../components/DefaultLayout"
import ContentRow from "../components/ContentRow"
import Header from "../components/header/ContentHeader"
import { Box, Typography } from "@material-ui/core"
import { pickColor } from "../lib/colorPicker"
import { useMobileSizeCheck } from "../hooks/MobileSizeHook"

function Media({ data }) {
  let media = data.allSitePage.edges[0].node.context
  let link = generateLink(media.link, pickColor(media.name))
  let { node } = data.screenshot.edges.find(({ node }) => node.name === media.name)

  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>{media.name}</title>
      </Helmet>
      <DefaultLayout background="white" tag="Medien">
        <Header squareColor="black" link={media.link} title={media.name} subtitle={media.descshort}/>
        <ContentRow desc={createDescription(media)} content={createContent(media, node, link, useMobileSizeCheck())}/>
      </DefaultLayout>
    </>
  )
}

function createDescription(media) {
  return (
    <div>
      {createDetail("Medientyp", media.mediatype.join(", "))}
      {createDetail("Stil", media.style.join(", "))}
      {createDetail("Auswahl", media.selection)}
      {createDetail("Kosten", media.pricing)}
      {createDetail("Lizenz", media.licence.join(", "))}
    </div>
  )
}

function createContent(media, { screenshot }, link, isMobile) {
  return (
    <div>
      <Box marginBottom="10px">
        <Typography variant="body1">{media.desclong}</Typography>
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

export default Media

export const query = graphql`
  query($path: String!) {
    allSitePage(filter: { path: { eq: $path }}) {
      edges {
        node {
          context {
            name
            descshort
            desclong
            licence
            pricing
            style
            selection
            mediatype
            link
          }
        }
      }
    }
    screenshot: allMediaJson {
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