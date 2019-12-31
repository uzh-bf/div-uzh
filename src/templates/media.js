import React from "react"
import { Helmet } from "react-helmet"
import { graphql } from "gatsby"
//components
import DefaultLayout from "../components/DefaultLayout"
import ContentRow from "../components/ContentRow"
import Header from "../components/header/ContentHeader"
import pic from "../images/tools/animaker.png"
import { Box, Typography } from "@material-ui/core"

function Tools({ data }) {
  var media = data.allSitePage.edges[0].node.context
  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>{media.name}</title>
      </Helmet>
      <DefaultLayout background="white" tag="Media">
        <Header squareColor="black" link={media.link} title={media.name} subtitle={media.descshort}/>
        <ContentRow desc={createDescription(media)} content={createContent(media)}/>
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

function createContent(media) {
  return (
    <div>
      <Box>
        <Typography variant="body1">{media.desclong}</Typography>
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
      <Typography variant="body1"><b>{name}</b></Typography>
      <Typography variant="body1">{value}</Typography>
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
  }
`