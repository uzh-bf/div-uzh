import { Typography } from '@material-ui/core'
import de from 'hyphenated-de'
import React from 'react'
import Hyphenated from 'react-hyphen'
import { Blogpost } from '../../lib/types'

function LunchtalkDescription({ talk }: { talk: Blogpost }) {
  return (
    <div>
      <Typography variant="body1">
        <i>{talk.title}</i>
      </Typography>
      <Hyphenated language={de}>
        <Typography variant="body2">{talk.subtitle}</Typography>
      </Hyphenated>
      <Typography variant="body1">
        <b>
          {talk.name},<br />
          {talk.company}
        </b>
      </Typography>
    </div>
  )
}

export default LunchtalkDescription
