import { MDXRemoteSerializeResult } from 'next-mdx-remote'
import Head from 'next/head'
import ContentRow from '../../components/content/ContentRow'
import DefaultLayout from '../../components/DefaultLayout'
import Content from '../../components/details/Content'
import KeyDataTool from '../../components/details/KeyDataTool'
import Header from '../../components/header/ContentHeader'
import { ToolPage as ToolPageType } from '../../lib/types'
import useTranslations from '../../lib/useTranslations'
import * as Util from '../../lib/util'

function ToolPage({
  source,
  toolpage,
}: {
  source: MDXRemoteSerializeResult
  toolpage: ToolPageType
}) {
  const t = useTranslations()

  return (
    <>
      <Head>
        <title>
          {t('title')} - {toolpage.title}
        </title>
        <meta charSet="utf-8" />
        <meta name="description" content={toolpage.subtitle} />
      </Head>
      <DefaultLayout background="white" title={t('tools.title')}>
        <Header
          showBackButton
          title={toolpage.title}
          subtitle={toolpage.subtitle}
        />
        <ContentRow
          description={<KeyDataTool toolpage={toolpage} />}
          content={
            <Content
              source={source}
              content={{
                title: toolpage.title,
                subtitle: toolpage.subtitle,
                image: toolpage.image,
                link: toolpage.link,
              }}
            />
          }
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = Util.getStaticProps('toolpages')
export const getStaticPaths = Util.getStaticPaths('toolpages')
export default ToolPage
