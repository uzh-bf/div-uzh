import React from "react"
import { Helmet } from "react-helmet"

//internationalization
import "../i18n"

//components
import Layout from "../components/layout"
import ContentRow from "../components/ContentRow"
import Header from "../components/header/ContentHeader"
import { Typography, Box } from "@material-ui/core";

function Index() {
  return (
    <Layout background="white" tag="lunchtalks">
      <Helmet>
          <meta charSet="utf-8" />
          <title>Lunchtalks</title>
      </Helmet>
      <Box style={{ width:"90%", height:"90%" }}>
        <Header squareColor="red" title="Lunchtalks" subtitle="Aufzeichnungen der Lunchtalks zum Thema Digitale Visualisierung im Oktober 2019"/>
        <ContentRow desc={ createTalk1Desc() } content={ createTalk1Content() }/>
      </Box>
    </Layout>
  )
}

function createTalk1Desc() {
  return (
    <div>
      <Typography variant="body1"><i>Informationsgrafiken</i></Typography>
      <Typography variant="body1">
        <b>
          Marina Bräm,<br/> 
          Design Director, Tamedia AG
        </b>
      </Typography> 
      <Typography variant="body1"><i>Infografik und Visual Storytelling im Journalismus</i></Typography>
    </div>
  )
}

function createTalk1Content() {
  return (
    <Typography variant="body1">
      Wie können Informationsgrafiken und Storytelling mit Fakten neue Erkenntnisse generieren, Einblicke oder Zusammenhänge aufzeigen, die ein Text nicht kann?
      Wie ergänzen sich Text und Infografik im gemeinsamen Storytelling – visuell und inhaltlich? Marina Bräm zeigt Einblicke in den Redaktionsalltag mit Beispielen aus dem schnelllebigen Tagesgeschäft und aus langfristigen Projekten, die schnittstellenübergreifend entwickelt wurden.
      <br/>
      > Link
      </Typography>
  )
}

export default Index