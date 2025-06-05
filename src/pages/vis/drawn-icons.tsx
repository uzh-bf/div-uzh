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
    src: '/assets/visualizations_drawnicons_1.jpg',
    alt: 'Drawn icon visualization 1',
  },
  {
    src: '/assets/visualizations_drawnicons_2.jpg',
    alt: 'Drawn icon visualization 2',
  },
  {
    src: '/assets/visualizations_drawnicons_3.jpg',
    alt: 'Drawn icon visualization 3',
  },
  {
    src: '/assets/visualizations_drawnicons_4.jpg',
    alt: 'Drawn icon visualization 4',
  },
  {
    src: '/assets/visualizations_drawnicons_5.jpg',
    alt: 'Drawn icon visualization 5',
  },
  {
    src: '/assets/visualizations_drawnicons_6.jpg',
    alt: 'Drawn icon visualization 6',
  },
  {
    src: '/assets/visualizations_drawnicons_7.jpg',
    alt: 'Drawn icon visualization 7',
  },
  {
    src: '/assets/visualizations_drawnicons_8.jpg',
    alt: 'Drawn icon visualization 8',
  },
  {
    src: '/assets/visualizations_drawnicons_9.jpg',
    alt: 'Drawn icon visualization 9',
  },
  {
    src: '/assets/visualizations_drawnicons_10.jpg',
    alt: 'Drawn icon visualization 10',
  },
]

function DrawnIcons({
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
        onClick={() => setModalOpen({ index: -1, open: false })}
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
              {IMAGES.map((image, index) => (
                <div key={index}>
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="cursor-pointer"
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
export default DrawnIcons
