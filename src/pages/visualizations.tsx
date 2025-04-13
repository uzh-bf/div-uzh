import Head from 'next/head'
import ContentBlock from '../components/content/ContentBlock'
import ContentRow from '../components/content/ContentRow'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import useTranslations from '../lib/useTranslations'
import { getStaticPropsLocale } from '../lib/util'

function Visualizations({
  messages,
  locale,
}: {
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })

  return (
    <>
      <Head>
        <title>{t('visualizations.title')}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={t('visualizations.subtitle')} />
      </Head>
      <DefaultLayout
        background="#fff"
        title={t('visualizations.title')}
        messages={messages}
        locale={locale}
      >
        <Header
          title={t('visualizations.title')}
          subtitle={t('visualizations.subtitle')}
          messages={messages}
        />
        <div className="-mt-3">
          {[
            { blockKey: 'drawnIcons', imgContain: true, newTab: false },
            { blockKey: 'vectorIcons', imgContain: true, newTab: false },
            { blockKey: 'doodly', imgContain: true, newTab: false },
            { blockKey: 'animaker', imgContain: true, newTab: false },
            { blockKey: 'h5p', imgContain: true, newTab: false },
            { blockKey: 'rMarkdown', imgContain: true, newTab: false },
          ].map((block) => (
            <ContentRow
              key={`visualization-${block.blockKey}`}
              description=""
              content={
                <ContentBlock
                  title={t(`visualizations.${block.blockKey}.title`)}
                  content={t(`visualizations.${block.blockKey}.content`)}
                  imgSrc={t(`visualizations.${block.blockKey}.imgSrc`)}
                  buttonText={t(`visualizations.${block.blockKey}.buttonText`)}
                  link={`/${locale}/${t(
                    `visualizations.${block.blockKey}.link`
                  )}`}
                  imgContain={block.imgContain}
                  newTab={block.newTab}
                />
              }
            />
          ))}
        </div>
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = getStaticPropsLocale()
export default Visualizations
