import React from 'react'
import { Helmet } from 'react-helmet'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import Test from '../components/visualizations/testVis'

function Visualizations() {
  const title = 'Visualisierungen'

  return (
    <>
      <Helmet>
        <meta charSet="utf-8" />
        <title>{title}</title>
      </Helmet>
      <DefaultLayout background="#fff" tag="Visualisierungen">
        <Header title={title} subtitle="Visualisierungen" />
        <Test />
      </DefaultLayout>
    </>
  )
}

export default Visualizations
