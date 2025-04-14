import { useTranslation } from 'next-export-i18n'
import { MDXRemoteSerializeResult } from 'next-mdx-remote'
import Head from 'next/head'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import Lunchtalk from '../components/lunchtalks/Lunchtalk'
import { Blogpost as BlogpostType } from '../lib/types'
import { getStaticPropsFolders } from '../lib/util'

function Lunchtalks({
  blogposts = [],
  messages,
  locale,
}: {
  blogposts?: { source: MDXRemoteSerializeResult; blogpost: BlogpostType }[]
  messages: Record<string, any>
  locale: string
}) {
  // const t = useTranslations({ messages })

  const { t } = useTranslation()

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
          messages={messages}
        />
        {orderedBlogposts.map((post) => (
          <Lunchtalk
            key={`lunchtalk-${post.blogpost.slug}`}
            source={post.source}
            talk={post.blogpost}
            messages={messages}
          />
        ))}
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = async () =>
  await getStaticPropsFolders(['blogposts'])({})

export default Lunchtalks
