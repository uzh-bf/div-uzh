import { MDXRemoteSerializeResult } from 'next-mdx-remote'
import Head from 'next/head'
import DefaultLayout from '../components/DefaultLayout'
import Filter from '../components/filter/Filter'
import {
  MediaFilter,
  MediaFilterCategory,
  MediaPage,
  ToolFilter,
  ToolFilterCategory,
  ToolPage,
} from '../lib/types'
import useTranslations from '../lib/useTranslations'
import { getStaticPropsFolders } from '../lib/util'

function Home({
  mediafiltercategories,
  mediafilters,
  toolfiltercategories,
  toolfilters,
  mediapages,
  toolpages,
  messages,
  locale,
}: {
  mediafiltercategories?: {
    source: MDXRemoteSerializeResult
    mediafiltercategory: MediaFilterCategory
  }[]
  mediafilters?: {
    source: MDXRemoteSerializeResult
    mediafilter: MediaFilter
  }[]
  toolfiltercategories?: {
    source: MDXRemoteSerializeResult
    toolfiltercategory: ToolFilterCategory
  }[]
  toolfilters?: { source: MDXRemoteSerializeResult; toolfilter: ToolFilter }[]
  mediapages?: { source: MDXRemoteSerializeResult; mediapage: MediaPage }[]
  toolpages?: { source: MDXRemoteSerializeResult; toolpage: ToolPage }[]
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })

  return (
    <div>
      <Head>
        <title>{t('title')}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content="Medien und Tools zum Thema 'Digitale Visualisierung'"
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <DefaultLayout
        background="transparent"
        title={t('toolbox.title')}
        messages={messages}
        locale={locale}
      >
        <Filter
          mediaFilterCategories={
            mediafiltercategories?.map(
              (category) => category.mediafiltercategory
            ) || []
          }
          mediaFilters={mediafilters?.map((filter) => filter.mediafilter) || []}
          toolFilterCategories={
            toolfiltercategories?.map(
              (category) => category.toolfiltercategory
            ) || []
          }
          toolFilters={toolfilters?.map((filter) => filter.toolfilter) || []}
          mediaPages={mediapages?.map((page) => page.mediapage) || []}
          toolPages={toolpages?.map((page) => page.toolpage) || []}
          messages={messages}
          locale={locale}
        />
      </DefaultLayout>
    </div>
  )
}

export const getStaticProps = async () =>
  await getStaticPropsFolders([
    'mediafiltercategories',
    'mediafilter',
    'toolfiltercategories',
    'toolfilter',
    'mediapages',
    'toolpages',
  ])({})

export default Home
