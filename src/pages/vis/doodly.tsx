import Head from 'next/head'
import { useState } from 'react'
import ImageZoom from '../../components/content/ImageZoom'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import Header from '../../components/header/ContentHeader'
import useTranslations from '../../lib/useTranslations'
import { getStaticPropsLocale } from '../../lib/util'

const SCREENSHOTS = [
  {
    src: '/assets/visualizations_doodly_1.png',
    alt: 'Screenshot of Doodly animation showing Corporate Finance concepts',
  },
  {
    src: '/assets/visualizations_doodly_2.png',
    alt: 'Second screenshot of Doodly animation illustrating Corporate Finance principles',
  },
]

function Doodly({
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
        onClick={() => setModalOpen({ index: -1, open: false })}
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
              {SCREENSHOTS.map((image, index) => (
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
          screenshot={SCREENSHOTS[modalOpen.index]?.src ?? ''}
          alt={SCREENSHOTS[modalOpen.index]?.alt ?? ''}
          width="60%"
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = getStaticPropsLocale()
export default Doodly
