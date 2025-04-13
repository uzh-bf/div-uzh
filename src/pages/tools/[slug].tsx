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
  messages,
  locale,
}: {
  source: MDXRemoteSerializeResult
  toolpage: ToolPageType
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })

  return (
    <>
      <Head>
        <title>
          {t('title')} - {toolpage.title}
        </title>
        <meta charSet="utf-8" />
        <meta name="description" content={toolpage.subtitle} />
      </Head>
      <DefaultLayout
        background="white"
        title={t('tools.title')}
        messages={messages}
        locale={locale}
      >
        <Header
          showBackButton
          title={toolpage.title}
          subtitle={toolpage.subtitle}
          messages={messages}
        />
        <ContentRow
          description={<KeyDataTool toolpage={toolpage} messages={messages} />}
          content={
            <Content
              source={source}
              content={{
                title: toolpage.title,
                subtitle: toolpage.subtitle,
                image: toolpage.image,
                link: toolpage.link,
              }}
              messages={messages}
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
