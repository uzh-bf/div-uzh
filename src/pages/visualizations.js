import React from "react"
import { Helmet } from "react-helmet"
//components
import DefaultLayout from "../components/DefaultLayout"
import Header from "../components/header/ContentHeader"
import IconsView from "../components/icons/IconsView"

function Visualizations() {
  let title = "Visualizations"

  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>{title}</title>
      </Helmet>
      <DefaultLayout background="#fff" tag="Icons">
        <Header title={title}
                subtitle="Icon Download test"/>
        <IconsView/>
      </DefaultLayout>
    </>
  )
}

export default Visualizations