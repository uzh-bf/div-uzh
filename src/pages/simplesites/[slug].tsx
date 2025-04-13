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

function Simplesite({
  simplesite,
  messages,
  locale,
}: {
  simplesite: SimpleSite
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })

  const {
    title,
    subtitle,
    textBlocks,
    multiColumnBlocks,
    gridBlocks,
    showContactHint,
    showBackButton,
  } = simplesite
  let textComponents: React.ReactNode[] = []
  const color = pickColor(title)

  if (textBlocks != null) {
    const orderedTextBlocks = sortBy(textBlocks, [prop('order'), 'asc'])
    textComponents = textComponents.concat(
      orderedTextBlocks.map((block) => (
        <TextBlock
          key={block.title}
          title={block.title}
          content={<ParsedText content={block.content} />}
        />
      ))
    )
  }

  if (multiColumnBlocks != null) {
    const orderedMultiColumnBlocks = sortBy(multiColumnBlocks, [
      prop('order'),
      'asc',
    ])
    textComponents = textComponents.concat(
      orderedMultiColumnBlocks.map((block) => (
        <MultiColumnBlock
          key={block.title}
          color={color}
          multiColumnBlock={block}
        />
      ))
    )
  }

  if (gridBlocks != null) {
    const orderedGridBlocks = sortBy(gridBlocks, [prop('order'), 'asc'])
    textComponents = textComponents.concat(
      orderedGridBlocks.map((block) => (
        <GridBlock key={block.title} gridBlock={block} />
      ))
    )
  }

  if (showContactHint === 'true') {
    textComponents.push(<ContactHint color={color} messages={messages} />)
  }

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={subtitle} />
      </Head>
      <DefaultLayout
        background="#FFFFFF"
        title={t('about.title')}
        messages={messages}
        locale={locale}
      >
        <Header
          title={title}
          subtitle={subtitle}
          messages={messages}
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
