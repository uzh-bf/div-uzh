import React from "react"
import { Helmet } from "react-helmet"
//components
import DefaultLayout from "../components/DefaultLayout"
import Filter from "../components/filter/Filter"

function Index() {
  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>Digital Visualization</title>
      </Helmet>
      <DefaultLayout background="transparent" tag="Toolbox">
        <Filter/>
      </DefaultLayout>
    </>
  )
}

export default Index