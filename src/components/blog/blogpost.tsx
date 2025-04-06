import { Box, Grid, Typography } from '@material-ui/core'
import { push } from '@socialgouv/matomo-next'
import de from 'hyphenated-de'
import { MDXRemote } from 'next-mdx-remote'
import React from 'react'
import Hyphenated from 'react-hyphen'
import { useMobileSizeCheck } from '../../hooks/MobileSizeHook'
import { pickColor } from '../../lib/colorPicker'
import ContentRow from '../content/ContentRow'
import { theme } from '../DefaultLayout'

interface DescriptionProps {
  frontMatter: any
}
const Description = ({ frontMatter }: DescriptionProps) => (
  <div>
    <Typography variant="body1">
      <i>{frontMatter.title}</i>
    </Typography>
    <Hyphenated language={de}>
      <Typography variant="body2">{frontMatter.subtitle}</Typography>
    </Hyphenated>
    <Typography variant="body1">
      <b>
        {frontMatter.name},<br />
        {frontMatter.company}
      </b>
    </Typography>
  </div>
)

interface LinkBlockProps {
  link: any
  isMobile: boolean
}
const LinkBlock = ({ link, isMobile }: LinkBlockProps) =>
  !isMobile ? (
    <Box display="flex">
      <Box flexGrow={1} />
      {link}
    </Box>
  ) : (
    link
  )

interface LinkProps {
  frontMatter: any
  color: string
  language: string
}
const Link = ({ frontMatter, color, language }: LinkProps) => {
  let linkText = ''
  if (language === 'en') {
    linkText = 'Link to the Video'
  } else {
    linkText = 'Link zum Video'
  }

  return (
    <Typography variant="subtitle1">
      <a
        href={frontMatter.link}
        rel="noopener noreferrer"
        target="_blank"
        style={{ color, textDecoration: 'none' }}
        onClick={() =>
          push([
            'trackEvent',
            'Lunchtalks',
            'Video Link clicked',
            frontMatter.link,
          ])
        }
      >
        <b>&gt;</b> {linkText}
      </a>
    </Typography>
  )
}

interface PostProps {
  frontMatter: any
  source: any
  isMobile: boolean
  color: string
  language: string
}
const Post = ({
  frontMatter,
  source,
  isMobile,
  color,
  language,
}: PostProps) => {
  const components = {}
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={5} lg={5}>
        <a href={frontMatter.link} rel="noopener noreferrer" target="_blank">
          <img src={frontMatter.image} width="100%" />
        </a>
      </Grid>
      <Grid item xs={12} sm={6} md={7} lg={7}>
        <div style={theme.typography.body1}>
          <MDXRemote {...source} components={components} />
        </div>
        <LinkBlock
          link={
            <Link frontMatter={frontMatter} color={color} language={language} />
          }
          isMobile={isMobile}
        />
      </Grid>
    </Grid>
  )
}

interface Props {
  source: any
  frontMatter: any
  language: string
}
const Blogpost = ({ source, frontMatter, language }: Props) => {
  const isMobile = useMobileSizeCheck()
  const color = pickColor('Lunchtalks')

  return (
    <ContentRow
      key={frontMatter.title}
      desc={<Description frontMatter={frontMatter} />}
      content={
        <Post
          frontMatter={frontMatter}
          source={source}
          isMobile={isMobile}
          color={color}
          language={language}
        />
      }
    />
  )
}

export default Blogpost
