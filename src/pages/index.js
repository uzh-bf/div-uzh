import React from "react"
import { Helmet } from "react-helmet"

//internationalization
import "../i18n"

//components
import Layout from "../components/layout"
import PageHeader from "../components/header/PageHeader"
import Filter from "../components/filter/Filter"

function Index() {
  return (
    <Layout>
      <Helmet>
          <meta charSet="utf-8" />
          <title>Digital Visualization</title>
      </Helmet>
      <PageHeader tag="toolbox" title="title" text="subtitle"/> 
      <Filter/> 
    </Layout>
  )
}

export default Index