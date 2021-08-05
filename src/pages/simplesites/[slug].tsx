import { Grid, Typography } from '@material-ui/core'
import Head from 'next/head'
import Link from 'next/link'
import React, { useState } from 'react'
import ContentRow from '../../components/content/ContentRow'
import DefaultLayout, { theme } from '../../components/DefaultLayout'
import ContactPopup from '../../components/feedback/ContactPopup'
import Header from '../../components/header/ContentHeader'
import { pickColor } from '../../lib/colorPicker'
import ParsedText from '../../lib/mdxParser'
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

interface ContactHintProps {
  setContactOpen: any
  color: string
  language: string
}
export const ContactHint = ({
  setContactOpen,
  color,
  language,
}: ContactHintProps) => {
  let contactHintContent: any
  if (language === 'en') {
    contactHintContent = (
      <div style={theme.typography.body1}>
        <b>Questions or suggestions?</b> Contact us{' '}
        <Typography
          style={{
            color: color,
            textDecoration: 'none',
            display: 'inline-block',
            cursor: 'pointer',
            fontSize: 14,
          }}
          onClick={() => setContactOpen(true)}
        >
          here
        </Typography>
        .
      </div>
    )
  } else {
    contactHintContent = (
      <div style={theme.typography.body1}>
        <b>Fragen oder Anregungen?</b> Kontaktiere uns{' '}
        <Typography
          style={{
            color: color,
            textDecoration: 'none',
            display: 'inline-block',
            cursor: 'pointer',
            fontSize: 14,
          }}
          onClick={() => setContactOpen(true)}
        >
          hier
        </Typography>
        .
      </div>
    )
  }

  return <ContentRow desc={''} content={contactHintContent} />
}

interface BlockProps {
  color: string
  index: number
  frontMatter: any
}
export const TextBlock = ({ color, index, frontMatter }: BlockProps) => {
  return (
    <ContentRow
      desc={
        <Typography variant="body1">
          <b>{frontMatter.textBlocks[index].title}</b>
        </Typography>
      }
      content={
        <div style={theme.typography.body1}>
          <ParsedText
            content={frontMatter.textBlocks[index].content}
            color={color}
          />
        </div>
      }
    />
  )
}

export const MultiColumnBlock = ({ color, index, frontMatter }: BlockProps) => {
  return (
    <ContentRow
      desc={
        <Typography variant="body1">
          <b>{frontMatter.multiColumnBlocks[index].title}</b>
        </Typography>
      }
      content={
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <ColumnBlock
              content={frontMatter.multiColumnBlocks[index].elements_content[0]}
              color={color}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <ColumnBlock
              content={frontMatter.multiColumnBlocks[index].elements_content[1]}
              color={color}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <ColumnBlock
              content={frontMatter.multiColumnBlocks[index].elements_content[2]}
              color={color}
            />
          </Grid>
        </Grid>
      }
    />
  )
}

interface BlockContentProps {
  content: any
  color: string
}
export const ColumnBlock = ({ content, color }: BlockContentProps) => {
  let output = []
  output.push(
    <Grid item key={content.title}>
      <Typography variant="body1">
        <b>{content.title}</b>{' '}
      </Typography>
    </Grid>
  )
  if (content.link != null) {
    output.push(
      <Grid item key={content.title + 'content'}>
        <div style={theme.typography.body1}>
          <ParsedText content={content.description} color={color} />
          <Link href={'../' + content.link}>
            <a
              style={{
                color: color,
                textDecoration: 'none',
                cursor: 'pointer',
                fontSize: 17,
              }}
            >
              <b>&gt;</b> Link
            </a>
          </Link>
        </div>
      </Grid>
    )
  } else {
    output.push(
      <Grid item key={content.title + 'content'}>
        <Typography variant="body1">
          {content.description}
          <br />
        </Typography>
      </Grid>
    )
  }

  return (
    <Grid container spacing={2}>
      {output}
    </Grid>
  )
}

export const GridBlock = ({ color, index, frontMatter }: BlockProps) => {
  return (
    <ContentRow
      desc={
        <Typography variant="body1">
          <b>{frontMatter.gridBlocks[index].title}</b>
        </Typography>
      }
      content={
        <GridContent color={color} content={frontMatter.gridBlocks[index]} />
      }
    />
  )
}

export const GridContent = ({ content, color }: BlockContentProps) => {
  let personsArr: any[]
  personsArr = []
  content.gridElements.forEach((gridElement: any) => {
    personsArr.push(
      <Grid item xs={12} sm={6} md={4} lg={4} key={gridElement.name}>
        <Typography variant="body1">
          <b>{gridElement.name}</b>
          <br />
          {gridElement.description}
        </Typography>
      </Grid>
    )
  })

  return (
    <Grid container spacing={3}>
      {personsArr}
    </Grid>
  )
}

export const getStaticProps = Util.getStaticProps('simplesites', false)
export const getStaticPaths = Util.getStaticPaths('simplesites')
export default Simplesite
