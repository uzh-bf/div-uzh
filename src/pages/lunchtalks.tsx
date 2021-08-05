import Head from 'next/head'
import React from 'react'
import Blogpost from '../components/blog/blogpost'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import * as Util from '../lib/util'

interface Props {
  filenames: any
  sourceArr: any
  frontMatterArr: any
  fileMissingArr: boolean[][]
  language: string
}

export const DEFAULT_LANG = 'de'

const Lunchtalks = ({
  filenames,
  sourceArr,
  frontMatterArr,
  fileMissingArr,
  language,
}: Props) => {
  const frontMatter = frontMatterArr[0]
  const source = sourceArr[0]
  const slugnames = filenames[0]
  const fileMissing = fileMissingArr[0]
  const title = 'Lunchtalks'
  let subtitle = ''

  if (language === 'en') {
    subtitle =
      'Recordings of the lunchtalks on the topic of digital visualization in October 2019'
  } else {
    subtitle =
      'Aufzeichnungen der Lunchtalks zum Thema Digitale Visualisierung im Oktober 2019'
  }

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
        <Posts
          posts={slugnames}
          frontMatter={frontMatter}
          source={source}
          fileMissing={fileMissing}
          language={language}
        />
      </DefaultLayout>
    </>
  )
}

interface PostsProps {
  posts: any[]
  frontMatter: any
  source: any
  fileMissing: boolean[]
  language: string
}
export const Posts = ({
  posts,
  frontMatter,
  source,
  fileMissing,
  language,
}: PostsProps) => {
  const blogpostArr = new Array(2 * posts.length)
  let order = [] // order array saves the position index of a post i at order[i]

  for (let k = 0; k < posts.length; k++) {
    if (frontMatter[k].order != undefined) {
      order[k] = frontMatter[k].order
    } else {
      order[k] = posts.length + k
    }
  }

  for (let i = 0; i < posts.length; i++) {
    if (fileMissing[i] == false) {
      blogpostArr.splice(
        order[i],
        1,
        <Blogpost
          frontMatter={frontMatter[i]}
          source={source[i]}
          key={i}
          language={language}
        />
      )
    }
  }
  return <div>{blogpostArr}</div>
}

export const getStaticProps = Util.getStaticPropsFolders(['blogposts'], false)
export default Lunchtalks
