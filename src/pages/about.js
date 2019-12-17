import React from "react"
import { Helmet } from "react-helmet"

//internationalization
import "../i18n"

//components
import Layout from "../components/layout"
import Header from "../components/header/ContentHeader"
import ContentRow from "../components/ContentRow"
import { Typography, Grid, Box } from "@material-ui/core";

function Index() {
  return (
    <Layout background="white" tag="about">
      <Helmet>
          <meta charSet="utf-8" />
          <title>Über div</title>
      </Helmet>
      <Box style={{ width:"90%", height:"90%" }}>
        <Header squareColor="green" title="Über das Projekt" subtitle="Digitale Visualisierung zur Verbesserung der Hochschullehre"/>
        <ContentRow desc={ createProjectDesc() } content={ createProjectContent() }/>
        <ContentRow desc={ createTCDesc() } content={ createTCContent() }/>
      </Box>
    </Layout>
  )
}

function createProjectDesc() {
  return (
    <Typography variant="body1"><b>Projektübersicht</b></Typography>
  )
}

function createProjectContent() {
  return (
    <Typography variant="body1">
      Mit dem Projekt “Digitale Visualisierung zur Verbesserung der Hochschullehre” möchte das Teaching Center des Instituts für Banking und Finance, mit der finanziellen Unterstützung von swissuniversities, die digitalen Kompetenzen der Dozierenden stärken. Der Fokus liegt dabei auf der Frage, wann und wie Visualisierungen sinnvoll in der Lehre eingesetzt werden sollen. Wann bringt eine Visualisierung einen Mehrwert? Und wie kann eine gewünschte Visualisierung einfach umgesetzt werden und mit welchen Tools? Von diesen digitalen Kompetenzen der Dozierenden sollen die Studierenden in Form von Lernerfolg profitieren.
      <br/>
      <br/>
      Das Projekt umfasst im Wesentlichen die drei folgenden Bausteine:
    </Typography>
  )
}

function createTCDesc() {
  return (
    <Typography variant="body1"><b>Teching Center</b></Typography>
  )
}

function createTCContent() {
  return (
    <Typography variant="body1">
      Innerhalb des Instituts für Banking und Finance der Wirtschaftswissenschaftlichen Fakultät der Universität Zürich ist das Teaching Center (TC) für die Betreuung diverser Vorlesungen des Instituts zuständig.
      <br/>
      <br/>
      Das Teaching Center wurde im Sommer 2011 gegründet und geht aus dem Swiss Virtual Campus Projekt «eCF: Get involved in Corporate Finance» hervor, in dessen Rahmen ein Blended Learning Konzept entwickelt wurde. Das erfolgreiche Konzept, das im Jahr 2006 mit dem Medida Prix gekürt wurde, wurde auf diverse Vorlesungen des Instituts übertragen. Heute profitieren jährlich rund 2'500 Studierende und über 200 Weiterbildungsteilnehmende vom zeit- und ortsunabhängigen Blended Learning Konzept.
      <br/>
      <br/>
      Neben der Betreuung diverses Vorlesung führt das TC immer wieder innovative Projekte im Bereich der Hochschullehre durch. So entwickelte das TC unter anderem den Klicker sowie einen Massive Open Online Course. Das Projekt «Digitale Visualisierung zur Verbesserung der Hochschullehre» ist ein weiterer Schritt in der Förderung der Lehre innerhalb des Instituts und darüber hinaus.
      <br/>
      <br/>
      Das Projektteam besteht aus folgenden Personen:
    </Typography>
  )
}

export default Index