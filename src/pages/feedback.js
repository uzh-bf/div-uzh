import React from "react"
import { Helmet } from "react-helmet"
//components
import DefaultLayout from "../components/DefaultLayout"
import Header from "../components/header/ContentHeader"

function Feedback() {
  let title = "Feedback"
  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>{title}</title>
      </Helmet>
      <DefaultLayout background="#FFFFFF" tag={title}>
        <Header title={title} subtitle="Website Digitale Visualisierung"/>
        <iframe id="di-contact" src="../contact/simple_contact.php" width="100%"/>
      </DefaultLayout>
    </>
  )
}

export default Feedback