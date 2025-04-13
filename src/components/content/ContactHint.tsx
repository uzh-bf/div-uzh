import { Typography } from '@mui/material'
import { useState } from 'react'
import useTheme from '../../lib/useTheme'
import useTranslations from '../../lib/useTranslations'
import ContactPopup from '../feedback/ContactPopup'
import ContentRow from './ContentRow'

function ContactHint({
  color,
  messages,
}: {
  color: string
  messages: Record<string, any>
}) {
  const theme = useTheme()
  const t = useTranslations({ messages })
  const [contactOpen, setContactOpen] = useState(false)

  return (
    <>
      <ContentRow
        description=""
        content={
          <div style={theme.typography.body1}>
            <>
              <b>{t('contact.questionOrSuggestion')}</b>{' '}
              {t('contact.contactUs')}{' '}
            </>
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
              {t('contact.here')}
            </Typography>
            .
          </div>
        }
      />
      <ContactPopup
        open={contactOpen}
        onClose={() => setContactOpen(false)}
        messages={messages}
      />
    </>
  )
}

export default ContactHint
