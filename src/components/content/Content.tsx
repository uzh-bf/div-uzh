import { Box, Typography } from '@material-ui/core'
import { MDXRemote } from 'next-mdx-remote'
import React, { useState } from 'react'
import 'react-medium-image-zoom/dist/styles.css'
import { theme } from '../../components/DefaultLayout'
import { useMobileSizeCheck } from '../../hooks/MobileSizeHook'
import { pickColor } from '../../lib/colorPicker'
import Share from '../social/Share'
import ImageZoom from './ImageZoom'

interface ContentProps {
  frontMatter: any
  source: any
  language: string
}
const Content = ({ frontMatter, source, language }: ContentProps) => {
  const [open, setOpen] = useState(false)
  const isMobile = useMobileSizeCheck()
  const components = {}
  let linkText: string
  if (language === 'en') {
    linkText = 'Link to the Website'
  } else {
    linkText = 'Link zur Website'
  }

  return (
    <Box
      onClick={() => {
        if (open == true) setOpen(false)
      }}
    >
      <Box marginBottom="10px">
        <div style={theme.typography.body1}>
          <MDXRemote {...source} component={components} />
        </div>
      </Box>
      <AlignedItem
        content={
          <CustomLink
            link={frontMatter.link}
            color={pickColor(frontMatter.title)}
            text={linkText}
          />
        }
        isMobile={isMobile}
      />
      <br />
      <AlignedItem
        content={
          <Share
            name={frontMatter.title}
            summary={frontMatter.subtitle}
            language={language}
          />
        }
        isMobile={isMobile}
      />
      <Box
        marginTop="40px"
        style={{ cursor: 'zoom-in' }}
        onClick={() => setOpen(true)}
      >
        <img src={frontMatter.image} alt={'screenshot'} />
      </Box>
      <ImageZoom
        open={open}
        onClose={() => setOpen(false)}
        screenshot={frontMatter.image}
      />
    </Box>
  )
}

interface CustomLinkProps {
  link: any
  color: string
  text: string
}
const CustomLink = ({ link, color, text }: CustomLinkProps) => {
  return (
    <Typography variant="subtitle1">
      <a
        href={link}
        rel="noopener noreferrer"
        target="_blank"
        style={{ color: color, textDecoration: 'none' }}
      >
        <b>&gt;</b> {text}
      </a>
    </Typography>
  )
}

interface AlignedItemProps {
  content: any
  isMobile: boolean
}
const AlignedItem = ({ content, isMobile }: AlignedItemProps) => {
  return !isMobile ? (
    <Box display="flex">
      <Box flexGrow={1} />
      {content}
    </Box>
  ) : (
    content
  )
}

export default Content
