/* eslint-disable jsx-a11y/anchor-is-valid */ // TODO: re-introduce this line once next has been upgraded
import { Box, Divider, Grid, Typography } from '@mui/material'
import Link from 'next/link'
import { useState } from 'react'
import ContactPopup from '../feedback/ContactPopup'

function PageFooter({ language }: { language: string }) {
  const [contactOpen, setContactOpen] = useState(false)

  let partnerTitle = ''
  let projectTitle = ''
  let structureTitle = ''
  let projectDesc = ''
  let linkNames: Array<string>
  linkNames = []
  let linkValues: Array<string>
  linkValues = []
  let uzhText = ''
  let impressumLink = ''
  let linkURL = ''
  let contactLink = ''
  const date = new Date()

  if (language === 'en') {
    partnerTitle = 'The Partners'
    projectTitle = 'The Project'
    structureTitle = 'The Structure'
    projectDesc =
      'The project "Digital Visualization to Improve University Teaching" was realized by the Department of Finance at the University of Zurich and financially supported by swissuniversities.'
    linkNames = [
      'Toolbox',
      'Icons',
      'Visualizations',
      'Lunchtalks',
      'About div',
    ]
    linkValues = [
      '/en',
      '/en/uzh_icons',
      '/en/visualizations',
      '/en/lunchtalks',
      '/en/about',
    ]
    uzhText = 'University of Zurich'
    impressumLink = 'Legal Notice and Privacy Policy'
    linkURL = '/en/impressum'
    contactLink = 'Contact'
  } else {
    partnerTitle = 'Die Partner'
    projectTitle = 'Das Projekt'
    structureTitle = 'Der Aufbau'
    projectDesc =
      'Das Projekt "Digitale Visualisierung zur Verbesserung der Hochschullehre" wurde durch das Institut für Finance der Universität Zürich realisiert und von swissuniversities finanziell gefördert.'
    linkNames = [
      'Werkzeugkasten',
      'Icons',
      'Visualisierungen',
      'Lunchtalks',
      'Über div',
    ]
    linkValues = [
      '/de',
      '/de/uzh_icons',
      '/de/visualizations',
      '/de/lunchtalks',
      '/de/about',
    ]
    uzhText = 'Universität Zürich'
    impressumLink = 'Impressum und Datenschutzerklärung'
    linkURL = '/de/impressum'
    contactLink = 'Kontakt'
  }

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
              <b>{partnerTitle}</b>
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
              <b>{projectTitle}</b>
            </Typography>
            <Typography>{projectDesc}</Typography>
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
              <b>{structureTitle}</b>
            </Typography>
            <Link passHref href={linkValues[0]} legacyBehavior>
              <Typography
                style={{
                  color: '#F088A5',
                  textDecoration: 'none',
                  cursor: 'pointer',
                }}
              >
                <b>&gt;</b> {linkNames[0]}
              </Typography>
            </Link>
            <Link passHref href={linkValues[1]} legacyBehavior>
              <Typography
                style={{
                  color: '#F088A5',
                  textDecoration: 'none',
                  cursor: 'pointer',
                }}
              >
                <b>&gt;</b> {linkNames[1]}
              </Typography>
            </Link>
            <Link passHref href={linkValues[2]} legacyBehavior>
              <Typography
                style={{
                  color: '#F088A5',
                  textDecoration: 'none',
                  cursor: 'pointer',
                }}
              >
                <b>&gt;</b> {linkNames[2]}
              </Typography>
            </Link>
            <Link passHref href={linkValues[3]} legacyBehavior>
              <Typography
                style={{
                  color: '#F088A5',
                  textDecoration: 'none',
                  cursor: 'pointer',
                }}
              >
                <b>&gt;</b> {linkNames[3]}
              </Typography>
            </Link>
            <Link passHref href={linkValues[4]} legacyBehavior>
              <Typography
                style={{
                  color: '#F088A5',
                  textDecoration: 'none',
                  cursor: 'pointer',
                }}
              >
                <b>&gt;</b> {linkNames[4]}
              </Typography>
            </Link>
          </Grid>
        </Grid>
      </Box>
      <Divider />
      <Box paddingTop="20px">
        <div style={{ fontSize: '0.7em' }}>
          © {uzhText} | {date.getFullYear()} |{' '}
          <Link
            passHref
            href={linkURL}
            style={{
              color: '#F088A5',
              textDecoration: 'none',
              cursor: 'pointer',
            }}
          >
            {impressumLink}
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
            {contactLink}
          </Typography>
        </div>
        <ContactPopup
          open={contactOpen}
          onClose={() => setContactOpen(false)}
          language={language}
        />
      </Box>
    </Box>
  )
}

export default PageFooter
