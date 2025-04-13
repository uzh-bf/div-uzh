import { Box } from '@mui/material'
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'
import { useState } from 'react'
import pickColor from '../../lib/colorPicker'
import useTheme from '../../lib/useTheme'
import useTranslations from '../../lib/useTranslations'
import ImageZoom from '../content/ImageZoom'
import Share from '../social/Share'
import ContentCustomLink from './ContentCustomLink'

function Content({
  source,
  content,
  messages,
}: {
  source: MDXRemoteSerializeResult
  content: { title: string; subtitle: string; image: string; link: string }
  messages: Record<string, any>
}) {
  const theme = useTheme()
  const t = useTranslations({ messages })
  const [imageModalOpen, setImageModalOpen] = useState(false)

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
          text={t('page.linkToWebsite')}
          link={content.link}
          color={pickColor(content.title)}
        />
      </div>
      <br />
      <div className="md:self-end">
        <Share
          name={content.title}
          summary={content.subtitle}
          messages={messages}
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
