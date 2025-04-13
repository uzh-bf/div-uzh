import { MDXRemoteSerializeResult } from 'next-mdx-remote'
import Head from 'next/head'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import Lunchtalk from '../components/lunchtalks/Lunchtalk'
import { Blogpost as BlogpostType } from '../lib/types'
import useTranslations from '../lib/useTranslations'
import { getStaticPropsFolders } from '../lib/util'

function Lunchtalks({
  blogposts = [],
  language,
  messages,
  locale,
}: {
  blogposts?: { source: MDXRemoteSerializeResult; blogpost: BlogpostType }[]
  language: string
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })
  const orderedBlogposts = blogposts.sort((a, b) => {
    const orderA = a.blogpost.order || 0
    const orderB = b.blogpost.order || 0
    return orderA - orderB
  })

  return (
    <>
      <Head>
        <title>{t('lunchtalks.title')}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={t('lunchtalks.subtitle')} />
      </Head>
      <DefaultLayout
        background="#ffffff"
        title={t('lunchtalks.title')}
        messages={messages}
        locale={locale}
      >
        <Header
          title={t('lunchtalks.title')}
          subtitle={t('lunchtalks.subtitle')}
          language={language}
        />
        {orderedBlogposts.map((post) => (
          <Lunchtalk
            key={`lunchtalk-${post.blogpost.slug}`}
            source={post.source}
            talk={post.blogpost}
            language={language}
          />
        ))}
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = async () =>
  await getStaticPropsFolders(['blogposts'])({})

export default Lunchtalks
