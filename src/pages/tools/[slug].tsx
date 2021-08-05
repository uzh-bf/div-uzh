import Head from 'next/head'
import React from 'react'
import Content from '../../components/content/Content'
import ContentRow from '../../components/content/ContentRow'
import DetailItem from '../../components/content/DetailItem'
import DefaultLayout from '../../components/DefaultLayout'
import Header from '../../components/header/ContentHeader'
import * as Util from '../../lib/util'

interface Props {
  source: any
  frontMatter: any
  language: string
}
const ToolPage = ({ source, frontMatter, language }: Props) => {
  return (
    <>
      <Head>
        <title>Digitale Visualisierung - {frontMatter.title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={frontMatter.subtitle} />
      </Head>
      <DefaultLayout
        background="white"
        tag="Werkzeuge"
        tagEN="Tools"
        language={language}
      >
        <Header
          title={frontMatter.title}
          subtitle={frontMatter.subtitle}
          showBackButton="true"
          language={language}
        />
        <ContentRow
          desc={<KeyDataTools frontMatter={frontMatter} language={language} />}
          content={
            <Content
              frontMatter={frontMatter}
              source={source}
              language={language}
            />
          }
        />
      </DefaultLayout>
    </>
  )
}

interface KeyDataProps {
  frontMatter: any
  language: string
}
const KeyDataTools = ({ frontMatter, language }: KeyDataProps) => {
  let keyData: any
  if (language === 'en') {
    keyData = (
      <>
        <DetailItem name="Complexity" value={frontMatter.complexity} />
        <DetailItem name="Platform" value={frontMatter.platforms.join(', ')} />
        <DetailItem name="Costs" value={frontMatter.pricing} />
        <DetailItem
          name="Interactive output"
          value={frontMatter.interactiveOutput}
        />
        <DetailItem name="University license" value={frontMatter.edulicense} />
        <DetailItem name="Data location" value={frontMatter.dataLocation} />
        <DetailItem
          name="Software type"
          value={frontMatter.softwaretype.join(', ')}
        />
      </>
    )
  } else {
    keyData = (
      <>
        <DetailItem name="Komplexität" value={frontMatter.complexity} />
        <DetailItem name="Plattform" value={frontMatter.platforms.join(', ')} />
        <DetailItem name="Kosten" value={frontMatter.pricing} />
        <DetailItem
          name="Interaktiver Output"
          value={frontMatter.interactiveOutput}
        />
        <DetailItem name="Hochschullizenz" value={frontMatter.edulicense} />
        <DetailItem name="Datenstandort" value={frontMatter.dataLocation} />
        <DetailItem
          name="Softwaretyp"
          value={frontMatter.softwaretype.join(', ')}
        />
      </>
    )
  }

  return <div>{keyData}</div>
}

export const getStaticProps = Util.getStaticProps('toolpages', false)
export const getStaticPaths = Util.getStaticPaths('toolpages')
export default ToolPage
