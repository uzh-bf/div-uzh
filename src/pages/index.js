import React from "react"

//internationalization
import "../i18n"

//components
import Layout from "../components/layout"
import PageHeader from "../components/header/PageHeader"
import Filter from "../components/filter/Filter"

function Index() {
  return (
    <Layout>
      <PageHeader tag="toolbox" title="title" text="subtitle"/> 
      <Filter/> 
    </Layout>
  )
}

export default Index