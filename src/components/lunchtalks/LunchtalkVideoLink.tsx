import { Typography } from '@material-ui/core'
import { push } from '@socialgouv/matomo-next'
import React from 'react'

function LunchtalkVideoLink({
  link,
  color,
  language,
}: {
  link: string
  color: string
  language: string
}) {
  return (
    <Typography variant="subtitle1">
      <a
        href={link}
        rel="noopener noreferrer"
        target="_blank"
        style={{ color, textDecoration: 'none' }}
        onClick={() =>
          push(['trackEvent', 'Lunchtalks', 'Video Link clicked', link])
        }
      >
        <b>&gt;</b> {language === 'en' ? 'Link to the Video' : 'Link zum Video'}
      </a>
    </Typography>
  )
}

export default LunchtalkVideoLink
