import { MDXRemoteSerializeResult } from 'next-mdx-remote'
import Head from 'next/head'
import React from 'react'
import ContentRow from '../../components/content/ContentRow'
import DefaultLayout from '../../components/DefaultLayout'
import Content from '../../components/details/Content'
import KeyDataTool from '../../components/details/KeyDataTool'
import Header from '../../components/header/ContentHeader'
import { ToolPage as ToolPageType } from '../../lib/types'
import * as Util from '../../lib/util'

function ToolPage({
  source,
  toolpage,
  language,
}: {
  source: MDXRemoteSerializeResult
  toolpage: ToolPageType
  language: string
}) {
  return (
    <>
      <Head>
        <title>Digitale Visualisierung - {toolpage.title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={toolpage.subtitle} />
      </Head>
      <DefaultLayout
        background="white"
        tag="Werkzeuge"
        tagEN="Tools"
        language={language}
      >
        <Header
          title={toolpage.title}
          subtitle={toolpage.subtitle}
          showBackButton="true"
          language={language}
        />
        <ContentRow
          description={<KeyDataTool toolpage={toolpage} language={language} />}
          content={
            <Content
              source={source}
              content={{
                title: toolpage.title,
                subtitle: toolpage.subtitle,
                image: toolpage.image,
                link: toolpage.link,
              }}
              language={language}
            />
          }
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = Util.getStaticProps('toolpages', false)
export const getStaticPaths = Util.getStaticPaths('toolpages')
export default ToolPage
