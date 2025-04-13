import Head from 'next/head'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import Header from '../../components/header/ContentHeader'
import useTranslations from '../../lib/useTranslations'
import { getStaticPropsLocale } from '../../lib/util'

function H5PAnimations({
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
        <title>{t('visualizations.h5p.pageTitle')}</title>
        <meta charSet="utf-8" />
        <meta
          name="description"
          content={t('visualizations.h5p.pageSubtitle')}
        />
      </Head>
      <DefaultLayout
        background="#FFFFFF"
        title={t('visualizations.h5p.pageTitle')}
        messages={messages}
        locale={locale}
      >
        <Header
          showBackButton
          title={t('visualizations.h5p.pageTitle')}
          subtitle={t('visualizations.h5p.pageSubtitle')}
          messages={messages}
        />
        <TextBlock
          title={t('description')}
          content={t('visualizations.h5p.description')}
        />
        <TextBlock
          title={t('visualizations.h5p.example')}
          content={
            <div style={{ position: 'relative', paddingBottom: '56.25%' }}>
              <iframe
                src="https://ebook01.bf.uzh.ch/h5px/wp-admin/admin-ajax.php?action=h5p_embed&id=3"
                style={{
                  position: 'absolute',
                  top: '0',
                  left: '0',
                  width: '100%',
                  height: '100%',
                }}
                frameBorder="0"
                allowFullScreen={false}
                scrolling="no"
                title="CF1 - Investitionsarten"
              />
              <script src="https://ebook01.bf.uzh.ch/h5px/wp-content/plugins/h5p/h5p-php-library/js/h5p-resizer.js" />
            </div>
          }
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = getStaticPropsLocale()
export default H5PAnimations
