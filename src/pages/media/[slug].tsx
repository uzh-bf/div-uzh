import { MDXRemoteSerializeResult } from 'next-mdx-remote'
import Head from 'next/head'
import ContentRow from '../../components/content/ContentRow'
import DefaultLayout from '../../components/DefaultLayout'
import Content from '../../components/details/Content'
import KeyDataMedia from '../../components/details/KeyDataMedia'
import Header from '../../components/header/ContentHeader'
import { MediaPage as MediaPageType } from '../../lib/types'
import useTranslations from '../../lib/useTranslations'
import * as Util from '../../lib/util'

function MediaPage({
  source,
  mediapage,
  messages,
  locale,
}: {
  source: MDXRemoteSerializeResult
  mediapage: MediaPageType
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })

  return (
    <>
      <Head>
        <title>
          ${t('title')} - {mediapage.title}
        </title>
        <meta charSet="utf-8" />
        <meta name="description" content={mediapage.subtitle} />
      </Head>

      <DefaultLayout
        background="#FFFFFF"
        title={t('media.title')}
        messages={messages}
        locale={locale}
      >
        <Header
          showBackButton
          title={mediapage.title}
          subtitle={mediapage.subtitle}
          messages={messages}
        />
        <ContentRow
          description={
            <KeyDataMedia mediapage={mediapage} messages={messages} />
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
              messages={messages}
            />
          }
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = Util.getStaticProps('mediapages')
export const getStaticPaths = Util.getStaticPaths('mediapages')
export default MediaPage
