import React from "react"
import { Helmet } from "react-helmet"
import Img from "gatsby-image"
import { useLunchtalksQuery } from "../hooks/LunchtalksHook"
//components
import DefaultLayout from "../components/DefaultLayout"
import ContentRow from "../components/ContentRow"
import Header from "../components/header/ContentHeader"
import { Grid, Typography } from "@material-ui/core"

function Lunchtalks() {
  let data = useLunchtalksQuery()
  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>Lunchtalks</title>
      </Helmet>
      <DefaultLayout background="#ffffff" tag="Lunchtalks">
        <Header title="Lunchtalks"
                subtitle="Aufzeichnungen der Lunchtalks zum Thema Digitale Visualisierung im Oktober 2019"/>
        {createContent(data)}
      </DefaultLayout>
    </>
  )
}

function createContent(data) {
  return data.edges.map(({ node }) => (
      <ContentRow desc={createTalkDesc(node)} content={createTalkContent(node)}/>
    ),
  )
}

function createTalkDesc(rowData) {
  return (
    <div>
      <Typography variant="body1"><i>{rowData.title}</i></Typography>
      <Typography variant="body1">
        <b>
          {rowData.name},<br/>
          {rowData.company}
        </b>
      </Typography>
      <Typography variant="body2">{rowData.subtitle}</Typography>
    </div>
  )
}

function createTalkContent(rowData) {
  return (
    <Grid container justifyAlignment="flex-start" spacing="3">
      <Grid item xs="12" sm="6" md="5" lg="5">
        <Img fluid={rowData.picture.childImageSharp.fluid}/>
      </Grid>
      <Grid item xs="12" sm="6" md="7" lg="7">
        <Typography variant="body1">
          {rowData.text}
          <br/>
          <a href={rowData.link} rel="noopener noreferrer" target="_blank">&gt; Link</a>
        </Typography>
      </Grid>
    </Grid>
  )
}

export default Lunchtalks