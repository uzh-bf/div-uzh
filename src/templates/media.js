import React from "react"
import { Helmet } from "react-helmet"
import { graphql } from "gatsby"
import Img from "gatsby-image"
//components
import DefaultLayout from "../components/DefaultLayout"
import ContentRow from "../components/ContentRow"
import Header from "../components/header/ContentHeader"
import { Box, Typography } from "@material-ui/core"

function Media({ data }) {
  let media = data.allSitePage.edges[0].node.context
  let { node } = data.screenshot.edges.find(({ node }) => node.name === media.name)

  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>{media.name}</title>
      </Helmet>
      <DefaultLayout background="white" tag="Medien">
        <Header squareColor="black" link={media.link} title={media.name} subtitle={media.descshort}/>
        <ContentRow desc={createDescription(media)} content={createContent(media, node)}/>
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

function createContent(media, { screenshot }) {
  return (
    <div>
      <Box>
        <Typography variant="body1">{media.desclong}</Typography>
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
      <Typography variant="body1"><b>{name}</b></Typography>
      <Typography variant="body1">{value}</Typography>
      <br/>
    </Box>
  )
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