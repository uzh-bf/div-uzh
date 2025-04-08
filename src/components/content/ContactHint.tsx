import { Typography } from '@material-ui/core'
import React, { Dispatch, SetStateAction } from 'react'
import useTheme from '../../lib/useTheme'
import ContentRow from './ContentRow'

function ContactHint({
  setContactOpen,
  color,
  language,
}: {
  setContactOpen: Dispatch<SetStateAction<boolean>>
  color: string
  language: string
}) {
  const theme = useTheme()

  return (
    <ContentRow
      description=""
      content={
        <div style={theme.typography.body1}>
          {language === 'en' ? (
            <>
              <b>Questions or suggestions?</b> Contact us{' '}
            </>
          ) : (
            <>
              <b>Fragen oder Anregungen?</b> Kontaktiere uns{' '}
            </>
          )}
          <Typography
            style={{
              color,
              textDecoration: 'none',
              display: 'inline-block',
              cursor: 'pointer',
              fontSize: 14,
            }}
            onClick={() => setContactOpen(true)}
          >
            {language === 'en' ? 'here' : 'hier'}
          </Typography>
          .
        </div>
      }
    />
  )
}

export default ContactHint
