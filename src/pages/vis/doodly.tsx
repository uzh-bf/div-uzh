import Head from 'next/head'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import Header from '../../components/header/ContentHeader'
import useTranslations from '../../lib/useTranslations'
import { getStaticPropsLocale } from '../../lib/util'

function Doodly({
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
        <title>{t('visualizations.doodly.pageTitle')}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={t('visualizations.doodly.pageSubtitle')}
        />
      </Head>
      <DefaultLayout
        background="#FFFFFF"
        title={t('visualizations.doodly.pageTitle')}
        messages={messages}
        locale={locale}
      >
        <Header
          showBackButton
          title={t('visualizations.doodly.pageTitle')}
          subtitle={t('visualizations.doodly.pageSubtitle')}
          messages={messages}
        />
        <TextBlock
          title={t('description')}
          content={t('visualizations.doodly.description')}
        />
        <TextBlock
          title={t('visualizations.doodly.videos')}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <video controls width="100%">
                  <source
                    src="/assets/visualizations_doodly_video_1.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>
              <div>
                <video controls width="100%">
                  <source
                    src="/assets/visualizations_doodly_video_2.mp4#t=0.1"
                    type="video/mp4"
                  />
                </video>
              </div>
            </div>
          }
        />
        <TextBlock
          title={t('visualizations.doodly.screenshots')}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <img
                  src="/assets/visualizations_doodly_1.png"
                  alt="Screenshot of Doodly animation showing Corporate Finance concepts"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_doodly_2.png"
                  alt="Second screenshot of Doodly animation illustrating Corporate Finance principles"
                />
              </div>
            </div>
          }
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = getStaticPropsLocale()
export default Doodly
