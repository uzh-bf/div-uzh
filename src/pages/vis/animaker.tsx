import Head from 'next/head'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import Header from '../../components/header/ContentHeader'
import useTranslations from '../../lib/useTranslations'
import { getStaticPropsLocale } from '../../lib/util'

function Animaker({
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
        <title>{t('visualizations.animaker.pageTitle')}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={t('visualizations.animaker.pageSubtitle')}
        />
      </Head>
      <DefaultLayout
        background="#FFFFFF"
        title={t('visualizations.animaker.pageTitle')}
        messages={messages}
        locale={locale}
      >
        <Header
          showBackButton
          title={t('visualizations.animaker.pageTitle')}
          subtitle={t('visualizations.animaker.pageSubtitle')}
          messages={messages}
        />
        <TextBlock
          title={t('description')}
          content={t('visualizations.animaker.description')}
        />
        <TextBlock
          title={t('visualizations.animaker.screenshots')}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div>
                <img
                  src="/assets/visualizations_animaker_1.png"
                  alt="Animaker visualization example 1"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_2.png"
                  alt="Animaker visualization example 2"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_3.png"
                  alt="Animaker visualization example 3"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_6.png"
                  alt="Animaker visualization example 6"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_5.png"
                  alt="Animaker visualization example 5"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_4.png"
                  alt="Animaker visualization example 4"
                />
              </div>
              <div>
                <img
                  src="/assets/visualizations_animaker_7.png"
                  alt="Animaker visualization example 7"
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
export default Animaker
