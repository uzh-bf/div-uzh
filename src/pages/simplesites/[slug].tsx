import Head from 'next/head'
import React from 'react'
import { prop, sortBy } from 'remeda'
import ContactHint from '../../components/content/ContactHint'
import GridBlock from '../../components/content/GridBlock'
import MultiColumnBlock from '../../components/content/MultiColumnBlock'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import Header from '../../components/header/ContentHeader'
import pickColor from '../../lib/colorPicker'
import ParsedText from '../../lib/mdxParser'
import { SimpleSite } from '../../lib/types'
import useTranslations from '../../lib/useTranslations'
import * as Util from '../../lib/util'

function Simplesite({ simplesite }: { simplesite: SimpleSite }) {
  const t = useTranslations()

  const {
    title,
    subtitle,
    textBlocks,
    multiColumnBlocks,
    gridBlocks,
    showContactHint,
    showBackButton,
  } = simplesite
  const color = pickColor(title)

  const allBlocks = [
    ...(textBlocks ?? []).map((b) => ({
      type: 'text' as const,
      order: b.order,
      data: b,
    })),
    ...(multiColumnBlocks ?? []).map((b) => ({
      type: 'multiColumn' as const,
      order: b.order,
      data: b,
    })),
    ...(gridBlocks ?? []).map((b) => ({
      type: 'grid' as const,
      order: b.order,
      data: b,
    })),
  ]

  const orderedBlocks = sortBy(allBlocks, [prop('order'), 'asc'])

  const textComponents: React.ReactNode[] = orderedBlocks.map((block) => {
    switch (block.type) {
      case 'text':
        return (
          <TextBlock
            key={block.data.title}
            title={block.data.title}
            content={<ParsedText content={block.data.content} />}
          />
        )
      case 'multiColumn':
        return (
          <MultiColumnBlock
            key={block.data.title}
            color={color}
            multiColumnBlock={block.data}
          />
        )
      case 'grid':
        return <GridBlock key={block.data.title} gridBlock={block.data} />
    }
  })

  if (showContactHint === 'true') {
    textComponents.push(<ContactHint color={color} />)
  }

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={subtitle} />
      </Head>
      <DefaultLayout background="#FFFFFF" title={t('about.title')}>
        <Header
          title={title}
          subtitle={subtitle}
          showBackButton={showBackButton === 'true'}
        />
        {textComponents}
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = Util.getStaticProps('simplesites')
export const getStaticPaths = Util.getStaticPaths('simplesites')
export default Simplesite
