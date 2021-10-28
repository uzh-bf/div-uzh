import React, { useState } from 'react'
import { Link } from 'gatsby'

import { OutboundLink } from 'gatsby-plugin-google-gtag'
import uzh_logo from '../../images/footer/uzh.svg'
import swissuni_logo from '../../images/footer/swissuni.svg'
import { Box, Divider, Grid, Typography } from '@material-ui/core'
import ContactPopup from '../feedback/ContactPopup'

/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
function PageFooter() {
  let linkStyle = { color: '#F088A5', textDecoration: 'none' }
  let [contactOpen, setContactOpen] = useState(false)
  return (
    <Box paddingTop="60px" paddingBottom="20px">
      <Box paddingBottom="20px">
        <Grid
          container
          mx="auto"
          spacing={3}
          alignItems="flex-start"
          justify="center"
        >
          <Grid item xs={12} sm={12} md={4} lg={6}>
            <Typography>
              <b>Die Partner</b>
            </Typography>
            <br />
            <Grid container spacing={3}>
              <Grid item xs={12} sm={6} md={12} lg={6}>
                <OutboundLink href="https://www.uzh.ch">
                  <img src={uzh_logo} alt="UZH Logo" width="90%" />
                </OutboundLink>
              </Grid>
              <Grid item xs={12} sm={6} md={12} lg={6}>
                <Box
                  display="flex"
                  height="100%"
                  alignItems="center"
                  justifyContent="center"
                >
                  <OutboundLink href="https://www.swissuniversities.ch">
                    <img
                      src={swissuni_logo}
                      alt="Swissuniversities"
                      width="90%"
                    />
                  </OutboundLink>
                </Box>
              </Grid>
            </Grid>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <Typography>
              <b>Das Projekt</b>
            </Typography>
            <br />
            <Typography>
              Das Projekt "Digitale Visualisierung zur Verbesserung der
              Hochschullehre" wurde durch das Institut für Banking und Finance
              der Universität Zürich realisiert und von swissuniversities
              finanziell gefördert.
            </Typography>
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={3}>
            <Typography>
              <b>Der Aufbau</b>
            </Typography>
            <br />
            <Link style={linkStyle} to="/">
              <Typography>
                <b>&gt;</b> Werkzeugkasten
              </Typography>
            </Link>
            <Link style={linkStyle} to="/lunchtalks">
              <Typography>
                <b>&gt;</b> Lunchtalks
              </Typography>
            </Link>
            <Link style={linkStyle} to="/about">
              <Typography>
                <b>&gt;</b> Über div
              </Typography>
            </Link>
          </Grid>
        </Grid>
      </Box>
      <Divider />
      <Box paddingTop="20px">
        <Typography style={{ fontSize: '0.7em' }}>
          © Universität Zürich | 01.05.2020 |{' '}
          <Link style={linkStyle} to="/impressum">
            Impressum und Datenschutzerklärung
          </Link>{' '}
          |{' '}
          <Typography
            style={{
              color: '#F088A5',
              textDecoration: 'none',
              display: 'inline-block',
              cursor: 'pointer',
            }}
            onClick={() => setContactOpen(true)}
          >
            Kontakt
          </Typography>
        </Typography>
        <ContactPopup
          open={contactOpen}
          onClose={() => setContactOpen(false)}
        />
      </Box>
    </Box>
  )
}

export default PageFooter
