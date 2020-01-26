import React from "react"
import { Helmet } from "react-helmet"
import Img from "gatsby-image"
import { useLunchtalksQuery } from "../hooks/LunchtalksHook"
import { pickColor } from "../lib/colorPicker"
//components
import DefaultLayout from "../components/DefaultLayout"
import ContentRow from "../components/ContentRow"
import Header from "../components/header/ContentHeader"
import { Box, Grid, Typography } from "@material-ui/core"

function Lunchtalks() {
  let data = useLunchtalksQuery()
  let title = "Lunchtalks"
  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>Lunchtalks</title>
      </Helmet>
      <DefaultLayout background="#ffffff" tag="Lunchtalks">
        <Header title={title}
                subtitle="Aufzeichnungen der Lunchtalks zum Thema Digitale Visualisierung im Oktober 2019"/>
        {createContent(data, title)}
      </DefaultLayout>
    </>
  )
}

function createContent(data, title) {
  return data.edges.map(({ node }) => (
      <ContentRow desc={createTalkDesc(node)} content={createTalkContent(node, pickColor(title))}/>
    ),
  )
}

function createTalkDesc(rowData) {
  return (
    <div>
      <Typography variant="body1"><i>{rowData.title}</i></Typography>
      <Typography variant="body2">{rowData.subtitle}</Typography>
      <Typography variant="body1">
        <b>
          {rowData.name},<br/>
          {rowData.company}
        </b>
      </Typography>
    </div>
  )
}

function createTalkContent(rowData, color) {
  return (
    <Grid container justifyAlignment="flex-start" spacing="3">
      <Grid item xs="12" sm="6" md="5" lg="5">
        <a href={rowData.link} rel="noopener noreferrer" target="_blank">
          <Img fluid={rowData.picture.childImageSharp.fluid}/>
        </a>
      </Grid>
      <Grid item xs="12" sm="6" md="7" lg="7">
        <Typography variant="body1">
          {rowData.text}
          <br/>
        </Typography>
        <Box display="flex">
          <Box flexGrow={1}/> TODO:
          <Typography variant="subtitle1">
            <a href={rowData.link} rel="noopener noreferrer" target="_blank"
               style={{ color: color, textDecoration: "none" }}>&gt; Link zum Video</a>
          </Typography>
        </Box>

      </Grid>
    </Grid>
  )
}

export default Lunchtalks