import Head from 'next/head'
import React, { useState } from 'react'
import ContactHint from '../../components/content/ContactHint'
import GridBlock from '../../components/content/GridBlock'
import MultiColumnBlock from '../../components/content/MultiColumnBlock'
import TextBlock from '../../components/content/TextBlock'
import DefaultLayout from '../../components/DefaultLayout'
import ContactPopup from '../../components/feedback/ContactPopup'
import Header from '../../components/header/ContentHeader'
import { pickColor } from '../../lib/colorPicker'
import * as Util from '../../lib/util'

interface Props {
  source: any
  frontMatter: any
  language: string
}
const Simplesite = ({ source, frontMatter, language }: Props) => {
  const title = frontMatter.title
  const color = pickColor(title)
  const [contactOpen, setContactOpen] = useState(false)
  let content = new Array(30)

  if (frontMatter.textBlocks != null) {
    frontMatter.textBlocks.forEach((textBlock: any) => {
      content.splice(
        textBlock.order,
        1,
        <TextBlock
          color={color}
          index={frontMatter.textBlocks.indexOf(textBlock)}
          frontMatter={frontMatter}
          key={textBlock.title}
        />
      )
    })
  }
  if (frontMatter.multiColumnBlocks != null) {
    frontMatter.multiColumnBlocks.forEach((columnBlock: any) => {
      content.splice(
        columnBlock.order,
        1,
        <MultiColumnBlock
          color={color}
          index={frontMatter.multiColumnBlocks.indexOf(columnBlock)}
          frontMatter={frontMatter}
          key={columnBlock.title}
        />
      )
    })
  }
  if (frontMatter.gridBlocks != null) {
    frontMatter.gridBlocks.forEach((gridBlock: any) => {
      content.splice(
        gridBlock.order,
        1,
        <GridBlock
          color={color}
          index={frontMatter.gridBlocks.indexOf(gridBlock)}
          frontMatter={frontMatter}
          key={gridBlock.title}
        />
      )
    })
  }

  if (frontMatter.showContactHint === 'true') {
    content.push(
      <ContactHint
        setContactOpen={setContactOpen}
        color={color}
        key={'contactHint'}
        language={language}
      />
    )
  }

  return (
    <>
      <Head>
        <title>{frontMatter.title}</title>
        <meta charSet="utf-8" />
        <meta name="description" content={frontMatter.subtitle} />
      </Head>
      <DefaultLayout
        background="#FFFFFF"
        tag={title}
        tagEN={title}
        language={language}
      >
        <Header
          title={frontMatter.title}
          subtitle={frontMatter.subtitle}
          showBackButton={frontMatter.showBackButton}
          language={language}
        />
        {content}
        <ContactPopup
          open={contactOpen}
          onClose={() => setContactOpen(false)}
          language={language}
        />
      </DefaultLayout>
    </>
  )
}

export const getStaticProps = Util.getStaticProps('simplesites', false)
export const getStaticPaths = Util.getStaticPaths('simplesites')
export default Simplesite
