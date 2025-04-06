import { MDXRemoteSerializeResult } from 'next-mdx-remote'
import Head from 'next/head'
import React from 'react'
import ContentRow from '../../components/content/ContentRow'
import DefaultLayout from '../../components/DefaultLayout'
import Content from '../../components/details/Content'
import KeyDataMedia from '../../components/details/KeyDataMedia'
import Header from '../../components/header/ContentHeader'
import { MediaPage as MediaPageType } from '../../lib/types'
import * as Util from '../../lib/util'

function MediaPage({
  source,
  mediapage,
  language,
}: {
  source: MDXRemoteSerializeResult
  mediapage: MediaPageType
  language: string
}) {
  return (
    <>
      <Head>
        <title>Digitale Visualisierung - {mediapage.title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={mediapage.subtitle} />
      </Head>

      <DefaultLayout
        background="#FFFFFF"
        tag="Medien"
        tagEN="Media"
        language={language}
      >
        <Header
          title={mediapage.title}
          subtitle={mediapage.subtitle}
          showBackButton="true"
          language={language}
        />
        <ContentRow
          description={
            <KeyDataMedia mediapage={mediapage} language={language} />
          }
          content={
            <Content
              source={source}
              content={{
                title: mediapage.title,
                subtitle: mediapage.subtitle,
                image: mediapage.image,
                link: mediapage.link,
              }}
              language={language}
            />
          }
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = Util.getStaticProps('mediapages', false)
export const getStaticPaths = Util.getStaticPaths('mediapages')
export default MediaPage
