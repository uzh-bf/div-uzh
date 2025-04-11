import { Grid2 } from '@mui/material'
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'
import { Blogpost } from '../../lib/types'
import useTheme from '../../lib/useTheme'
import LunchtalkVideoLink from './LunchtalkVideoLink'

function LunchtalkContent({
  talk,
  source,
  color,
  language,
}: {
  talk: Blogpost
  source: MDXRemoteSerializeResult
  color: string
  language: string
}) {
  const theme = useTheme()

  return (
    <Grid2 container spacing={3}>
      <Grid2
        size={{
          xs: 12,
          sm: 6,
          md: 5,
          lg: 5,
        }}
      >
        <a href={talk.link} rel="noopener noreferrer" target="_blank">
          <img
            src={talk.image}
            width="100%"
            alt={talk.title || 'Lunchtalk presentation'}
          />
        </a>
      </Grid2>
      <Grid2
        className="flex flex-col items-start"
        size={{
          xs: 12,
          sm: 6,
          md: 7,
          lg: 7,
        }}
      >
        <div style={theme.typography.body1}>
          <MDXRemote {...source} />
        </div>
        <div className="md:self-end">
          <LunchtalkVideoLink
            link={talk.link}
            color={color}
            language={language}
          />
        </div>
      </Grid2>
    </Grid2>
  )
}

export default LunchtalkContent
