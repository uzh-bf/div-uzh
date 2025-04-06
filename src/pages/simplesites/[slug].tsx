import Head from 'next/head'
import React, { useState } from 'react'
import { prop, sortBy } from 'remeda'
import ContactHint from '../../components/content/ContactHint'
import GridBlock from '../../components/content/GridBlock'
import MultiColumnBlock from '../../components/content/MultiColumnBlock'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import ContactPopup from '../../components/feedback/ContactPopup'
import Header from '../../components/header/ContentHeader'
import pickColor from '../../lib/colorPicker'
import ParsedText from '../../lib/mdxParser'
import { SimpleSite } from '../../lib/types'
import * as Util from '../../lib/util'

const Simplesite = ({
  simplesite,
  language,
}: {
  simplesite: SimpleSite
  language: string
}) => {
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
  const [contactOpen, setContactOpen] = useState(false)

  if (textBlocks != null) {
    const orderedTextBlocks = sortBy(textBlocks, [prop('order'), 'asc'])
    textComponents = textComponents.concat(
      orderedTextBlocks.map((block) => (
        <TextBlock
          key={block.title}
          title={block.title}
          content={<ParsedText content={block.content} color={color} />}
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
        <GridBlock key={block.title} color={color} gridBlock={block} />
      ))
    )
  }

  if (showContactHint === 'true') {
    textComponents.push(
      <ContactHint
        key="contactHint"
        setContactOpen={setContactOpen}
        color={color}
        language={language}
      />
    )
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
        tag={title}
        tagEN={title}
        language={language}
      >
        <Header
          title={title}
          subtitle={subtitle}
          showBackButton={showBackButton === 'true'}
          language={language}
        />
        {textComponents}
        <ContactPopup
          open={contactOpen}
          onClose={() => setContactOpen(false)}
          language={language}
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = Util.getStaticProps('simplesites')
export const getStaticPaths = Util.getStaticPaths('simplesites')
export default Simplesite
