import Head from 'next/head'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import Header from '../../components/header/ContentHeader'
import useTranslations from '../../lib/useTranslations'
import { getStaticPropsLocale } from '../../lib/util'

function RMarkdown({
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
        <title>{t('visualizations.rMarkdown.pageTitle')}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={t('visualizations.rMarkdown.pageSubtitle')}
        />
      </Head>
      <DefaultLayout
        background="#FFFFFF"
        title={t('visualizations.rMarkdown.pageTitle')}
        messages={messages}
        locale={locale}
      >
        <Header
          showBackButton
          title={t('visualizations.rMarkdown.pageTitle')}
          subtitle={t('visualizations.rMarkdown.pageSubtitle')}
          messages={messages}
        />
        <TextBlock
          title={t('description')}
          content={t('visualizations.rMarkdown.description')}
        />
        <TextBlock
          title={t('visualizations.rMarkdown.example')}
          content={
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_1.png"
                  alt="R Markdown visualization example 1"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_2.png"
                  alt="R Markdown visualization example 2"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_3.png"
                  alt="R Markdown visualization example 3"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_4.png"
                  alt="R Markdown visualization example 4"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_5.png"
                  alt="R Markdown visualization example 5"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_6.png"
                  alt="R Markdown visualization example 6"
                />
              </div>
              <div className="m-2 shadow-md">
                <img
                  src="/assets/visualizations_rmarkdown_7.png"
                  alt="R Markdown visualization example 7"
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
export default RMarkdown
