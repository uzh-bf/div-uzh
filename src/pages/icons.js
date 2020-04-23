import React from "react"
import { Helmet } from "react-helmet"
//components
import DefaultLayout from "../components/DefaultLayout"
import Header from "../components/header/ContentHeader"
import IconsView from "../components/icons/IconsView"

function Icons() {
  let title = "Icons"

  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>Lunchtalks</title>
      </Helmet>
      <DefaultLayout background="#fff" tag="Icons">
        <Header title={title}
                subtitle="Icon Download test"/>
        <IconsView/>
      </DefaultLayout>
    </>
  )
}

export default Icons