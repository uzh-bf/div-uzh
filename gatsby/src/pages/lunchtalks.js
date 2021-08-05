import React from 'react'
import { Helmet } from 'react-helmet'
import Img from 'gatsby-image'
import Hyphenated from 'react-hyphen'
import de from 'hyphenated-de'
import { Box, Grid, Typography } from '@material-ui/core'
import { useLunchtalksQuery } from '../hooks/LunchtalksHook'
import { pickColor } from '../lib/colorPicker'
import { useMobileSizeCheck } from '../hooks/MobileSizeHook'
import DefaultLayout from '../components/DefaultLayout'
import ContentRow from '../components/content/ContentRow'
import Header from '../components/header/ContentHeader'

function Lunchtalks() {
  const data = useLunchtalksQuery()
  const isMobile = useMobileSizeCheck()
  const title = 'Lunchtalks'
  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Lunchtalks</title>
      </Helmet>
      <DefaultLayout background="#ffffff" tag="Lunchtalks">
        <Header
          title={title}
          subtitle="Aufzeichnungen der Lunchtalks zum Thema Digitale Visualisierung im Oktober 2019"
        />
        {createContent(data, title, isMobile)}
      </DefaultLayout>
    </>
  )
}

function createContent(data, title, isMobile) {
  return data.edges.map(({ node }) => (
    <ContentRow
      key={node.title}
      desc={createTalkDesc(node)}
      content={createTalkContent(node, pickColor(title), isMobile)}
    />
  ))
}

function createTalkDesc(rowData) {
  return (
    <div>
      <Typography variant="body1">
        <i>{rowData.title}</i>
      </Typography>
      <Hyphenated language={de}>
        <Typography variant="body2">{rowData.subtitle}</Typography>
      </Hyphenated>
      <Typography variant="body1">
        <b>
          {rowData.name},<br />
          {rowData.company}
        </b>
      </Typography>
    </div>
  )
}

function createTalkContent(rowData, color, isMobile) {
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={5} lg={5}>
        <a href={rowData.link} rel="noopener noreferrer" target="_blank">
          <Img fluid={rowData.picture.childImageSharp.fluid} />
        </a>
      </Grid>
      <Grid item xs={12} sm={6} md={7} lg={7}>
        <Typography variant="body1">
          {rowData.text}
          <br />
        </Typography>
        {alignLink(generateLink(rowData.link, color), isMobile)}
      </Grid>
    </Grid>
  )
}

function generateLink(link, color) {
  return (
    <Typography variant="subtitle1">
      <a
        href={link}
        rel="noopener noreferrer"
        target="_blank"
        style={{ color, textDecoration: 'none' }}
      >
        <b>&gt;</b> Link zum Video
      </a>
    </Typography>
  )
}

function alignLink(link, isMobile) {
  return !isMobile ? (
    <Box display="flex">
      <Box flexGrow={1} />
      {link}
    </Box>
  ) : (
    link
  )
}

export default Lunchtalks
