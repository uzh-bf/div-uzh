import { Typography } from '@material-ui/core'
import React from 'react'
import { theme } from '../DefaultLayout'
import ContentRow from './ContentRow'

interface ContactHintProps {
  setContactOpen: any
  color: string
  language: string
}
const ContactHint = ({ setContactOpen, color, language }: ContactHintProps) => {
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

  return <ContentRow description={''} content={contactHintContent} />
}

export default ContactHint
