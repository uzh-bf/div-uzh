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
const MediaPage = ({ source, frontMatter, language }: Props) => {
  return (
    <>
      <Head>
        <title>Digitale Visualisierung - {frontMatter.title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={frontMatter.subtitle} />
      </Head>

      <DefaultLayout
        background="#FFFFFF"
        tag="Medien"
        tagEN="Media"
        language={language}
      >
        <Header
          title={frontMatter.title}
          subtitle={frontMatter.subtitle}
          showBackButton="true"
          language={language}
        />
        <ContentRow
          desc={<KeyDataMedia frontMatter={frontMatter} language={language} />}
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
const KeyDataMedia = ({ frontMatter, language }: KeyDataProps) => {
  let keyData: any
  if (language === 'en') {
    keyData = (
      <>
        <DetailItem name="Media type" value={frontMatter.mediatype} />
        <DetailItem name="Style" value={frontMatter.style} />
        <DetailItem name="Selection" value={frontMatter.selection} />
        <DetailItem name="Costs" value={frontMatter.pricing} />
        <DetailItem name="License" value={frontMatter.license} />
      </>
    )
  } else {
    keyData = (
      <>
        <DetailItem name="Medientyp" value={frontMatter.mediatype} />
        <DetailItem name="Stil" value={frontMatter.style} />
        <DetailItem name="Auswahl" value={frontMatter.selection} />
        <DetailItem name="Kosten" value={frontMatter.pricing} />
        <DetailItem name="Lizenz" value={frontMatter.license} />
      </>
    )
  }
  return <div>{keyData}</div>
}

export const getStaticProps = Util.getStaticProps('mediapages', false)
export const getStaticPaths = Util.getStaticPaths('mediapages')
export default MediaPage
