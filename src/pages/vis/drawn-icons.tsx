import Head from 'next/head'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import Header from '../../components/header/ContentHeader'
import useTranslations from '../../lib/useTranslations'
import { getStaticPropsLocale } from '../../lib/util'

function DrawnIcons({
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
        <title>{t('visualizations.drawnIcons.pageTitle')}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={t('visualizations.drawnIcons.pageSubtitle')}
        />
      </Head>
      <DefaultLayout
        background="#FFFFFF"
        title={t('visualizations.drawnIcons.pageTitle')}
        messages={messages}
        locale={locale}
      >
        <Header
          showBackButton
          title={t('visualizations.drawnIcons.pageTitle')}
          subtitle={t('visualizations.drawnIcons.pageSubtitle')}
          messages={messages}
        />
        <TextBlock
          title={t('description')}
          content={t('visualizations.drawnIcons.description')}
        />
        <TextBlock
          title={t('visualizations.drawnIcons.icons')}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <img
                  src="/assets/visualizations_drawnicons_1.jpg"
                  alt="Drawn icon visualization 1"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_2.jpg"
                  alt="Drawn icon visualization 2"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_3.jpg"
                  alt="Drawn icon visualization 3"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_4.jpg"
                  alt="Drawn icon visualization 4"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_5.jpg"
                  alt="Drawn icon visualization 5"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_6.jpg"
                  alt="Drawn icon visualization 6"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_7.jpg"
                  alt="Drawn icon visualization 7"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_8.jpg"
                  alt="Drawn icon visualization 8"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_9.jpg"
                  alt="Drawn icon visualization 9"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_drawnicons_10.jpg"
                  alt="Drawn icon visualization 10"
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
export default DrawnIcons
