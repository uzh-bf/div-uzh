import React from "react"
import { Helmet } from "react-helmet"
//components
import DefaultLayout from "../components/DefaultLayout"
import Header from "../components/header/ContentHeader"
import IconsView from "../components/icons/IconsView"
import SocialMetadata from "../components/social/SocialMetadata"

function UZH_Icons() {
  let title = "Icons"
  let subtitle = "Icons für den Einsatz in der Lehre und Forschung"

  return (
    <>
      <Helmet>
        <meta charSet="utf-8"/>
        <title>{title}</title>
      </Helmet>
      <SocialMetadata name={title} descshort={subtitle}/>
      <DefaultLayout background="#fff" tag={title}>
        <Header title={title} subtitle={subtitle}/>
        <IconsView/>
      </DefaultLayout>
    </>
  )
}

export default UZH_Icons