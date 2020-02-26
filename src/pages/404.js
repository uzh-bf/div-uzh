import React from "react"
import { Helmet } from "react-helmet"
//components
import DefaultLayout from "../components/DefaultLayout"
import Header from "../components/header/ContentHeader"

function Impressum() {
  let title = "Page not found"
  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>{title}</title>
      </Helmet>
      <DefaultLayout background="#FFFFFF" tag={title}>
        <Header title={title} subtitle="404 - This page does not exist"/>
      </DefaultLayout>
    </>
  )
}

export default Impressum