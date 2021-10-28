import React, { useState } from 'react'
import { Helmet } from 'react-helmet'
import { Link } from 'gatsby'
import { OutboundLink } from 'gatsby-plugin-google-gtag'
import { Grid, Typography } from '@material-ui/core'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import ContentRow from '../components/content/ContentRow'
import { pickColor } from '../lib/colorPicker'
import ContactPopup from '../components/feedback/ContactPopup'

function About() {
  const [contactOpen, setContactOpen] = useState(false)
  const title = 'Über das Projekt'
  const color = pickColor(title)
  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>Über div</title>
      </Helmet>
      <DefaultLayout background="#FFFFFF" tag="Über div">
        <Header
          title={title}
          subtitle="Digitale Visualisierung zur Verbesserung der Hochschullehre"
        />
        <ContentRow
          desc={createProjectDesc()}
          content={createProjectContent()}
        />
        <ContentRow
          desc={createBuildingblocksDesc()}
          content={createBuildingblocksContent(color)}
        />
        <ContentRow desc={createTCDesc()} content={createTCContent(color)} />
        <ContentRow
          desc={createTeamDesc()}
          content={createTeamContent(color)}
        />
      </DefaultLayout>
    </>
  )

  function createProjectDesc() {
    return (
      <Typography variant="body1">
        <b>Projektübersicht</b>
      </Typography>
    )
  }

  function createProjectContent() {
    return (
      <Typography variant="body1">
        Mit dem Projekt “Digitale Visualisierung zur Verbesserung der
        Hochschullehre” möchte das Teaching Center des Instituts für Banking und
        Finance, mit der finanziellen Unterstützung von swissuniversities, die
        digitalen Kompetenzen der Dozierenden stärken. Der Fokus liegt dabei auf
        der Frage, wann und wie Visualisierungen sinnvoll in der Lehre
        eingesetzt werden sollen. Wann bringt eine Visualisierung einen
        Mehrwert? Und wie kann eine gewünschte Visualisierung einfach umgesetzt
        werden und mit welchen Tools? Von diesen digitalen Kompetenzen der
        Dozierenden sollen die Studierenden in Form von Lernerfolg profitieren.
        <br />
        <br />
        Das Projekt umfasst im Wesentlichen die drei folgenden Bausteine:
      </Typography>
    )
  }

  function createBuildingblocksDesc() {
    return (
      <Typography variant="body1">
        <b>Die drei Bausteine</b>
      </Typography>
    )
  }

  function createBuildingblocksContent(color) {
    return (
      <Grid container spacing={3}>
        <Grid item xs={12} sm={6} md={4} lg={4}>
          {createBlock1(color)}
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={4}>
          {createBlock2(color)}
        </Grid>
        <Grid item xs={12} sm={6} md={4} lg={4}>
          {createBlock3()}
        </Grid>
      </Grid>
    )
  }

  function createTCDesc() {
    return (
      <Typography variant="body1">
        <b>Teaching Center</b>
      </Typography>
    )
  }

  function createTCContent(color) {
    return (
      <Typography variant="body1">
        Innerhalb des Instituts für Banking und Finance der
        Wirtschaftswissenschaftlichen Fakultät der Universität Zürich ist das
        Teaching Center (TC) für die Betreuung diverser Vorlesungen des
        Instituts zuständig.
        <br />
        <br />
        Das Teaching Center wurde im Sommer 2011 gegründet und geht aus dem
        Swiss Virtual Campus Projekt «eCF: Get involved in Corporate Finance»
        hervor, in dessen Rahmen ein Blended Learning Konzept entwickelt wurde.
        Das erfolgreiche Konzept, das im Jahr 2006 mit dem Medida Prix gekürt
        wurde, wurde auf diverse Vorlesungen des Instituts übertragen. Heute
        profitieren jährlich rund 2'500 Studierende und über 200
        Weiterbildungsteilnehmende vom zeit- und ortsunabhängigen Blended
        Learning Konzept.
        <br />
        <br />
        Neben der Betreuung diverser Vorlesungen führt das TC immer wieder
        innovative Projekte im Bereich der Hochschullehre durch. So entwickelte
        das TC unter anderem den Klicker (
        <OutboundLink
          href="https://www.klicker.uzh.ch"
          style={{ color, textDecoration: 'none' }}
          rel="noopener noreferrer"
          target="_blank"
        >
          www.klicker.uzh.ch
        </OutboundLink>
        ) sowie einen Massive Open Online Course (“Das liebe Geld - Finance im
        Alltag” auf Coursera). Das Projekt «Digitale Visualisierung zur
        Verbesserung der Hochschullehre» ist ein weiterer Schritt zur Förderung
        der Lehre innerhalb des Instituts und darüber hinaus.
        <br />
        <br />
        Das Projektteam besteht aus folgenden Personen:
      </Typography>
    )
  }

  function createTeamDesc() {
    return (
      <Typography variant="body1">
        <b>Das Team</b>
      </Typography>
    )
  }

  function createTeamContent(color) {
    return (
      <>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <Typography variant="body1">
              <b>Alexander F. Wagner</b>
              <br />
              Prof. Dr.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <Typography variant="body1">
              <b>Jannick Sicher</b>
              <br />
              Projektleitung (Phase III)
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <Typography variant="body1">
              <b>Patrick Meyer</b>
              <br />
              Projektleitung (Phase I und II)
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <Typography variant="body1">
              <b>Mirko Reichlin</b>
              <br />
              Projektleitung (Phase I)
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <Typography variant="body1">
              <b>Lisa Liechti</b>
              <br />
              Projektleitung (Phase II)
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <Typography variant="body1">
              <b>Dimitri Kohler</b>
              <br />
              Entwickler
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <Typography variant="body1">
              <b>Marius Quiblier</b>
              <br />
              Projektmitarbeiter
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <Typography variant="body1">
              <b>Melina Camin</b>
              <br />
              Projektmitarbeiterin
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <Typography variant="body1">
              <b>Julian Müller</b>
              <br />
              Ehemaliger Projektmitarbeiter
            </Typography>
          </Grid>
        </Grid>
        <br />
        <br />
        <Typography variant="body1">
          <b>Fragen oder Anregungen?</b> Kontaktiere uns{' '}
          <Typography
            style={{
              color: '#F088A5',
              textDecoration: 'none',
              display: 'inline-block',
              cursor: 'pointer',
            }}
            onClick={() => setContactOpen(true)}
          >
            hier
          </Typography>
          .
        </Typography>
        <ContactPopup
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </>
    )
  }

  function createBlock1(color) {
    return (
      <Grid container spacing={2}>
        <Grid item>
          <Typography variant="body1">
            <b>Lunchtalks zum Thema Digitale Visualisierung</b>{' '}
          </Typography>
        </Grid>
        <Grid item>
          <Typography variant="body1">
            Im Oktober haben die Lunchtalks zum Thema Digitale Visualisierung
            stattgefunden. Ausgewählte Experten aus der Praxis sowie aus dem
            Hochschulumfeld haben gezeigt, wie Visualisierungen mit einfachen
            Mitteln in der Lehre (z.B. in eLearning-Kursen) und in der
            Forschungs­kommunikation einsetzt werden können. Die Videos sind
            unter folgendem Link zu finden:
            <br />
            <Link
              style={{
                color,
                textDecoration: 'none',
                fontSize: '1.2em',
              }}
              to="./lunchtalks"
            >
              <b>&gt;</b> Link
            </Link>
          </Typography>
        </Grid>
      </Grid>
    )
  }

  function createBlock2(color) {
    return (
      <Grid container spacing={2}>
        <Grid item>
          <Typography variant="body1">
            <b>Werkzeugkasten mit nützlichen Tools und Medien</b>
          </Typography>
        </Grid>
        <Grid item>
          <Typography variant="body1">
            Dozierende haben häufig eine Vorstellung, was sie visualisieren
            möchten bzw. welche Visualisierungsform (Grafik, Animation,
            Interaktives Element, Erklärvideo, Talking Head etc.) sie wünschen.
            Die Auswahl des richtigen Tools bzw. die Umsetzung fällt jedoch
            schwer. Der Werkzeug­kasten soll hier Abhilfe schaffen. Zu jeder
            Visualisierungsform werden geeignete Tools vorgestellt. Der
            Werkzeugkasten ist unter folgendem Link zu finden:
            <br />
            <Link
              style={{
                color,
                textDecoration: 'none',
                fontSize: '1.2em',
              }}
              to="/"
            >
              <b>&gt;</b> Link
            </Link>
          </Typography>
        </Grid>
      </Grid>
    )
  }

  function createBlock3() {
    return (
      <Grid container spacing={2}>
        <Grid item>
          <Typography variant="body1">
            <b>Visualisierungen im Bereich Finance</b>
          </Typography>
        </Grid>
        <Grid item>
          <Typography variant="body1">
            Im Frühlingssemester 2020 wird das Wissen, welches durch die
            Lunchtalks sowie durch eigene Nachforschungen gewonnen wurde, auf
            die Unterlagen bzw. die Online-Kurse ausgewählter
            Finance-Vorlesungen angewendet. Die Durchführung dieser Vorlesungen
            findet voraussichtlich im Herbstsemester 2020 statt. Wir berichten
            dann von unseren Erfahrungen und zeigen Best-Practice-Beispiele.
          </Typography>
        </Grid>
      </Grid>
    )
  }
}

export default About
