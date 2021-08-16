import { Box, Grid, Grow } from '@material-ui/core'
import { ThemeProvider } from '@material-ui/core/styles'
import React, { useEffect, useState } from 'react'
import { theme } from '../DefaultLayout'
import ContactButton from '../feedback/ContactButton'
import ScrollToTopComponent from '../scroll/ScrollToTop'

interface ButtonBarProps {
  language: string
}
const ButtonBar = ({ language }: ButtonBarProps) => {
  const [visible, setVisible] = useState(false)
  const toggleVisibility = () => {
    window.pageYOffset > 300 ? setVisible(true) : setVisible(false)
  }

  useEffect(() => {
    document.addEventListener('scroll', () => toggleVisibility())
    return () => window.removeEventListener('scroll', () => toggleVisibility())
  }, [])

  if (visible) {
    return (
      <Grow in={true} mountOnEnter unmountOnExit>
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
  } else {
    return <></>
  }
}

export default ButtonBar
