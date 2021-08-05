import React from 'react'
import { Helmet } from 'react-helmet'
import { Typography } from '@material-ui/core'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import ContentRow from '../components/content/ContentRow'

function Impressum() {
  const title = 'Impressum'
  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{title}</title>
      </Helmet>
      <DefaultLayout background="#FFFFFF" tag={title}>
        <Header title={title} subtitle="Website Digitale Visualisierung" />
        <ContentRow
          desc={createHerausgeber()}
          content={createHerausgeberContent()}
        />
        <ContentRow
          desc={createRedaktion()}
          content={createRedaktionContent()}
        />
        <ContentRow
          desc={createWebmaster()}
          content={createWebmasterContent()}
        />
        <ContentRow
          desc={createDatenschutz()}
          content={createDatenschutzContent()}
        />
      </DefaultLayout>
    </>
  )
}

function createHerausgeber() {
  return (
    <Typography variant="body1">
      <b>Herausgeber</b>
    </Typography>
  )
}

function createHerausgeberContent() {
  return (
    <Typography variant="body1">
      Teaching Center - Institut für Banking und Finance
    </Typography>
  )
}

function createRedaktion() {
  return (
    <Typography variant="body1">
      <b>Redaktion</b>
    </Typography>
  )
}

function createRedaktionContent() {
  return (
    <Typography variant="body1">
      Elisabeth Liechti, Patrick Meyer, Julian Müller, Mirko Reichlin
    </Typography>
  )
}

function createWebmaster() {
  return (
    <Typography variant="body1">
      <b>Webmaster</b>
    </Typography>
  )
}

function createWebmasterContent() {
  return <Typography variant="body1">Dimitri Kohler</Typography>
}

function createDatenschutz() {
  return (
    <Typography variant="body1">
      <b>
        Datenschutzerklärung für die <br /> Nutzung von Google Analytics
      </b>
    </Typography>
  )
}

function createDatenschutzContent() {
  return (
    <Typography variant="body1">
      Diese Website benutzt Google Analytics, einen Webanalysedienst der
      Alphabet Inc. (“Google”). Google Analytics verwendet sog. “Cookies”:
      Textdateien, die auf Ihrem Computer gespeichert werden und die eine
      Analyse der Benutzung der Website durch Sie ermöglichen. Die durch den
      Cookie erzeugten Informationen über Ihre Benutzung dieser Website werden
      in der Regel an einen Server von Google in den USA übertragen und dort
      gespeichert. Im Falle der Aktivierung der IP-Anonymisierung auf dieser
      Webseite wird Ihre IP-Adresse von Google jedoch innerhalb von
      Mitgliedstaaten der Europäischen Union oder in anderen Vertragsstaaten des
      Abkommens über den Europäischen Wirtschaftsraum zuvor gekürzt.
      <br />
      <br />
      Nur in Ausnahmefällen wird die volle IP-Adresse an einen Server von Google
      in den USA übertragen und dort gekürzt. Google wird diese Informationen
      benutzen, um Ihre Nutzung der Website auszuwerten, um Reports über die
      Websiteaktivitäten für die Websitebetreiber zusammenzustellen und um
      weitere mit der Websitenutzung und der Internetnutzung verbundene
      Dienstleistungen zu erbringen. Auch wird Google diese Informationen
      gegebenenfalls an Dritte übertragen, sofern dies gesetzlich vorgeschrieben
      oder soweit Dritte diese Daten im Auftrag von Google verarbeiten. Die im
      Rahmen von Google Analytics von Ihrem Browser übermittelte IP-Adresse wird
      nicht mit anderen Daten von Google zusammengeführt. Durch die Nutzung
      dieser Website erklären Sie sich mit der Bearbeitung der über Sie
      erhobenen Daten durch Google in der zuvor beschriebenen Art und Weise und
      zu dem zuvor benannten Zweck einverstanden.
    </Typography>
  )
}

export default Impressum
