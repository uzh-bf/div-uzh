import Head from 'next/head'
import DefaultLayout from '../components/DefaultLayout'
import Header from '../components/header/ContentHeader'
import IconsView from '../components/icons/IconsView'
import useTranslations from '../lib/useTranslations'
import { getStaticPropsLocale } from '../lib/util'

function UZHIcons({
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
        <title>{t('icons.title')}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={t('icons.subtitle')} />
      </Head>
      <DefaultLayout
        background="#fff"
        title={t('icons.title')}
        messages={messages}
        locale={locale}
      >
        <Header
          title={t('icons.title')}
          subtitle={t('icons.subtitle')}
          messages={messages}
        />
        <IconsView messages={messages} locale={locale} />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = getStaticPropsLocale()
export default UZHIcons
