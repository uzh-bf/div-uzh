import { MDXRemoteSerializeResult } from 'next-mdx-remote'
import Head from 'next/head'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import Lunchtalk from '../components/lunchtalks/Lunchtalk'
import { Blogpost as BlogpostType } from '../lib/types'
import { getStaticPropsFolders } from '../lib/util'

function Lunchtalks({
  blogposts = [],
  language,
}: {
  blogposts?: { source: MDXRemoteSerializeResult; blogpost: BlogpostType }[]
  language: string
}) {
  const title = 'Lunchtalks'
  const subtitle =
    language === 'en'
      ? 'Recordings of the lunchtalks on the topic of digital visualization in October 2019'
      : 'Aufzeichnungen der Lunchtalks zum Thema Digitale Visualisierung im Oktober 2019'

  const orderedBlogposts = blogposts.sort((a, b) => {
    const orderA = a.blogpost.order || 0
    const orderB = b.blogpost.order || 0
    return orderA - orderB
  })

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={subtitle} />
      </Head>
      <DefaultLayout
        background="#ffffff"
        tag={title}
        tagEN={title}
        language={language}
      >
        <Header title="Lunchtalks" subtitle={subtitle} language={language} />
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

// Fix the getStaticProps function for the root path
export const getStaticProps = async () =>
  await getStaticPropsFolders(['blogposts'])({})

export default Lunchtalks
