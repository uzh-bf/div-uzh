import { Box, Divider, Grid, Typography } from '@mui/material'
import Link from 'next/link'
import { useState } from 'react'
import useMenuItems from '../../lib/useMenuItems'
import useTranslations from '../../lib/useTranslations'
import ContactPopup from '../feedback/ContactPopup'

function PageFooter({
  messages,
  locale,
}: {
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })
  const [contactOpen, setContactOpen] = useState(false)
  const menuItems = useMenuItems({ messages })
  const date = new Date()

  return (
    <Box paddingTop="60px" paddingBottom="20px">
      <Box paddingBottom="20px">
        <Grid
          container
          spacing={3}
          alignItems="flex-start"
          justifyContent="center"
        >
          <Grid
            size={{
              xs: 12,
              sm: 12,
              md: 4,
              lg: 6,
            }}
          >
            <Typography style={{ marginBottom: 20 }}>
              <b>{t('footer.partnerTitle')}</b>
            </Typography>
            <Grid container spacing={3}>
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  md: 12,
                  lg: 6,
                }}
              >
                <Link passHref href="https://www.uzh.ch" legacyBehavior>
                  <img
                    src="/assets/footer/uzh.svg"
                    alt="UZH Logo"
                    width="90%"
                  />
                </Link>
              </Grid>
              <Grid
                size={{
                  xs: 12,
                  sm: 6,
                  md: 12,
                  lg: 6,
                }}
              >
                <Box
                  display="flex"
                  height="100%"
                  alignItems="center"
                  justifyContent="center"
                >
                  <Link
                    passHref
                    href="https://www.swissuniversities.ch"
                    legacyBehavior
                  >
                    <img
                      src="/assets/footer/swissuni.svg"
                      alt="Swissuniversities"
                      width="90%"
                    />
                  </Link>
                </Box>
              </Grid>
            </Grid>
          </Grid>
          <Grid
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3,
            }}
          >
            <Typography style={{ marginBottom: 20 }}>
              <b>{t('footer.projectTitle')}</b>
            </Typography>
            <Typography>{t('footer.projectDesc')}</Typography>
          </Grid>
          <Grid
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3,
            }}
          >
            <Typography style={{ marginBottom: 20 }}>
              <b>{t('footer.structureTitle')}</b>
            </Typography>
            {menuItems.map((item) => (
              <Link
                key={item.text}
                passHref
                href={`/${locale}${item.link}`}
                legacyBehavior
              >
                <Typography
                  style={{
                    color: '#F088A5',
                    textDecoration: 'none',
                    cursor: 'pointer',
                  }}
                >
                  <b>&gt;</b> {item.text}
                </Typography>
              </Link>
            ))}
          </Grid>
        </Grid>
      </Box>
      <Divider />
      <Box paddingTop="20px">
        <div style={{ fontSize: '0.7em' }}>
          © {t('footer.uzhText')} | {date.getFullYear()} |{' '}
          <Link
            passHref
            href={t('footer.linkURL')}
            style={{
              color: '#F088A5',
              textDecoration: 'none',
              cursor: 'pointer',
            }}
          >
            {t('footer.impressumLink')}
          </Link>{' '}
          |{' '}
          <Typography
            style={{
              color: '#F088A5',
              textDecoration: 'none',
              display: 'inline-block',
              cursor: 'pointer',
              fontSize: '1em',
            }}
            onClick={() => setContactOpen(true)}
          >
            {t('footer.contactLink')}
          </Typography>
        </div>
        <ContactPopup
          open={contactOpen}
          onClose={() => setContactOpen(false)}
          messages={messages}
        />
      </Box>
    </Box>
  )
}

export default PageFooter
