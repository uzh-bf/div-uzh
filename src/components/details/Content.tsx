import { Box } from '@material-ui/core'
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'
import React, { useState } from 'react'
import 'react-medium-image-zoom/dist/styles.css'
import pickColor from '../../lib/colorPicker'
import ImageZoom from '../content/ImageZoom'
import { theme } from '../DefaultLayout'
import Share from '../social/Share'
import ContentCustomLink from './ContentCustomLink'

const Content = ({
  source,
  content,
  language,
}: {
  source: MDXRemoteSerializeResult
  content: {
    title: string
    subtitle: string
    image: string
    link: string
  }
  language: string
}) => {
  const [imageModalOpen, setImageModalOpen] = useState(false)
  let linkText: string
  if (language === 'en') {
    linkText = 'Link to the Website'
  } else {
    linkText = 'Link zur Website'
  }

  return (
    <Box
      // clicking outside of the modal -> close the modal (when open)
      onClick={() => {
        if (imageModalOpen) {
          setImageModalOpen(false)
        }
      }}
      className="flex flex-col items-start"
    >
      <div style={theme.typography.body1} className="mb-2">
        <MDXRemote {...source} />
      </div>
      <div className="md:self-end">
        <ContentCustomLink
          text={linkText}
          link={content.link}
          color={pickColor(content.title)}
        />
      </div>
      <br />
      <div className="md:self-end">
        <Share
          name={content.title}
          summary={content.subtitle}
          language={language}
        />
      </div>
      <Box
        marginTop="40px"
        style={{ cursor: 'zoom-in' }}
        onClick={() => setImageModalOpen(true)}
      >
        <img
          src={content.image}
          alt={`Screenshot of tool/media ${content.title}`}
        />
      </Box>
      <ImageZoom
        open={imageModalOpen}
        onClose={() => setImageModalOpen(false)}
        screenshot={content.image}
      />
    </Box>
  )
}

export default Content
