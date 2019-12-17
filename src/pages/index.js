import React from "react"
import { Helmet } from "react-helmet"

//internationalization
import "../i18n"

//components
import Layout from "../components/layout"
import Filter from "../components/filter/Filter"

function Index() {
  return (
    <Layout background="transparent" tag="toolbox">
      <Helmet>
          <meta charSet="utf-8" />
          <title>Digital Visualization</title>
      </Helmet>
      <Filter/> 
    </Layout>
  )
}

export default Index