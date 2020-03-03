import React from "react"
import { Helmet } from "react-helmet"
//components
import Filter from "../components/filter/Filter"
import DefaultLayout from "../components/DefaultLayout"
import LogRocket from "logrocket"

function Index() {
  LogRocket.init("q17vb4/div")
  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>Digitale Visualisierung</title>
      </Helmet>
      <DefaultLayout background="transparent" tag="Werkzeugkasten">
        <Filter/>
      </DefaultLayout>
    </>
  )
}

export default Index