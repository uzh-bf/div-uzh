import Head from 'next/head'
import { useState } from 'react'
import ImageZoom from '../../components/content/ImageZoom'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import Header from '../../components/header/ContentHeader'
import useTranslations from '../../lib/useTranslations'
import { getStaticPropsLocale } from '../../lib/util'

const IMAGES = [
  {
    src: '/assets/visualizations_rmarkdown_1.png',
    alt: 'R Markdown visualization example 1',
  },
  {
    src: '/assets/visualizations_rmarkdown_2.png',
    alt: 'R Markdown visualization example 2',
  },
  {
    src: '/assets/visualizations_rmarkdown_3.png',
    alt: 'R Markdown visualization example 3',
  },
  {
    src: '/assets/visualizations_rmarkdown_4.png',
    alt: 'R Markdown visualization example 4',
  },
  {
    src: '/assets/visualizations_rmarkdown_5.png',
    alt: 'R Markdown visualization example 5',
  },
  {
    src: '/assets/visualizations_rmarkdown_6.png',
    alt: 'R Markdown visualization example 6',
  },
  {
    src: '/assets/visualizations_rmarkdown_7.png',
    alt: 'R Markdown visualization example 7',
  },
]

function RMarkdown({
  messages,
  locale,
}: {
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })
  const [modalOpen, setModalOpen] = useState<{ index: number; open: boolean }>({
    index: -1,
    open: false,
  })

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
        onClick={() => setModalOpen({ index: -1, open: false })}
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
              {IMAGES.map((image, index) => (
                <div key={index}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="m-2 cursor-pointer rounded-xl p-2 shadow-md"
                    onClick={(e) => {
                      e.stopPropagation()
                      setModalOpen({ index, open: true })
                    }}
                  />
                </div>
              ))}
            </div>
          }
        />
        <ImageZoom
          open={modalOpen.open}
          onClose={() => setModalOpen({ index: -1, open: false })}
          screenshot={IMAGES[modalOpen.index]?.src ?? ''}
          alt={IMAGES[modalOpen.index]?.alt ?? ''}
          width="60%"
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = getStaticPropsLocale()
export default RMarkdown
