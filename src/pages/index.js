import React from "react"
import { Helmet } from "react-helmet"

//internationalization
import "../i18n"

//components
import DefaultLayout from "../components/DefaultLayout"
import Filter from "../components/filter/Filter"

function Index() {
  return (
    <DefaultLayout background="transparent" tag="toolbox">
      <Helmet>
          <meta charSet="utf-8" />
          <title>Digital Visualization</title>
      </Helmet>
      <Filter/> 
    </DefaultLayout>
  )
}

export default Index