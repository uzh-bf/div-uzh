import Head from 'next/head'
import DefaultLayout from '../components/DefaultLayout'
import Filter from '../components/filter/Filter'
import * as Util from '../lib/util'

interface HomeProps {
  sourceArr: any
  frontMatterArr: any
  filenames: any
  language: string
}
export default function Home({
  sourceArr,
  frontMatterArr,
  filenames,
  language,
}: HomeProps) {
  return (
    <div>
      <Head>
        {/* // TODO: internationalize */}
        <title>Digitale Visualisierung</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content="Medien und Tools zum Thema 'Digitale Visualisierung'" // TODO: internationalize
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <DefaultLayout
        background="transparent"
        tag="Werkzeugkasten"
        tagEN="Toolbox"
        language={language}
      >
        <Filter
          sourceArr={sourceArr}
          frontMatterArr={frontMatterArr}
          filenames={filenames}
          language={language}
        />
      </DefaultLayout>
    </div>
  )
}

export const getStaticProps = Util.getStaticPropsFolders(
  [
    'mediafiltercategories',
    'mediafilter',
    'toolfiltercategories',
    'toolfilter',
    'mediapages',
    'toolpages',
  ],
  false
)
