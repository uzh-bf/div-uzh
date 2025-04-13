import { Grid } from '@mui/material'
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'
import { Blogpost } from '../../lib/types'
import useTheme from '../../lib/useTheme'
import LunchtalkVideoLink from './LunchtalkVideoLink'

function LunchtalkContent({
  talk,
  source,
  color,
  messages,
}: {
  talk: Blogpost
  source: MDXRemoteSerializeResult
  color: string
  messages: Record<string, any>
}) {
  const theme = useTheme()

  return (
    <Grid container spacing={3}>
      <Grid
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
      </Grid>
      <Grid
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
            messages={messages}
          />
        </div>
      </Grid>
    </Grid>
  )
}

export default LunchtalkContent
