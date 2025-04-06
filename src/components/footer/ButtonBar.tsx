import { Box, Grid, Grow } from '@material-ui/core'
import { ThemeProvider } from '@material-ui/core/styles'
import React, { useEffect, useState } from 'react'
import useTheme from '../../lib/useTheme'
import ContactButton from '../feedback/ContactButton'
import ScrollToTopComponent from '../scroll/ScrollToTop'

function ButtonBar({ language }: { language: string }) {
  const theme = useTheme()
  const [visible, setVisible] = useState(false)
  const toggleVisibility = () => setVisible(window.pageYOffset > 300)

  useEffect(() => {
    document.addEventListener('scroll', () => toggleVisibility())
    return () => window.removeEventListener('scroll', () => toggleVisibility())
  }, [])

  if (visible) {
    return (
      <Grow in mountOnEnter unmountOnExit>
        <Box
          style={{
            position: 'fixed',
            bottom: '2rem',
            right: '2rem',
            cursor: 'pointer',
          }}
        >
          <Grid container spacing={1}>
            <Grid item>
              <ThemeProvider theme={theme}>
                <ContactButton language={language} />
              </ThemeProvider>
            </Grid>
            <Grid item>
              <ThemeProvider theme={theme}>
                <ScrollToTopComponent />
              </ThemeProvider>
            </Grid>
          </Grid>
        </Box>
      </Grow>
    )
  }

  return <></>
}

export default ButtonBar
