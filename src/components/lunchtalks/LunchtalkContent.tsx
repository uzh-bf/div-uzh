import { Grid } from '@material-ui/core'
import { MDXRemote, MDXRemoteSerializeResult } from 'next-mdx-remote'
import React from 'react'
import { Blogpost } from '../../lib/types'
import { theme } from '../DefaultLayout'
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
  const components = {}
  return (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6} md={5} lg={5}>
        <a href={talk.link} rel="noopener noreferrer" target="_blank">
          <img
            src={talk.image}
            width="100%"
            alt={talk.title || 'Lunchtalk presentation'}
          />
        </a>
      </Grid>
      <Grid
        item
        xs={12}
        sm={6}
        md={7}
        lg={7}
        className="flex flex-col items-start"
      >
        <div style={theme.typography.body1}>
          <MDXRemote {...source} components={components} />
        </div>
        <div className="md:self-end">
          <LunchtalkVideoLink
            link={talk.link}
            color={color}
            language={language}
          />
        </div>
      </Grid>
    </Grid>
  )
}

export default LunchtalkContent
