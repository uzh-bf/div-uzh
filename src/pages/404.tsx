import Head from 'next/head'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import useTranslations from '../lib/useTranslations'
import { getStaticPropsLocale } from '../lib/util'

function ErrorPage({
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
        <title>{t('error.title')}</title>
        <meta charSet="utf-8" />
      </Head>
      <DefaultLayout
        background="#FFFFFF"
        title={t('error.title')}
        messages={messages}
        locale={locale}
      >
        <Header
          showBackButton
          title={t('error.title')}
          subtitle={t('error.subtitle')}
          messages={messages}
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = getStaticPropsLocale()
export default ErrorPage
