import { Box, Grid, Grow, Theme } from '@mui/material'
import { useEffect, useState } from 'react'
import ContactButton from '../feedback/ContactButton'
import ScrollToTopComponent from '../scroll/ScrollToTop'

declare module '@mui/styles/defaultTheme' {
  interface DefaultTheme extends Theme {}
}

declare module '@mui/styles/defaultTheme' {
  interface DefaultTheme extends Theme {}
}

function ButtonBar({ language }: { language: string }) {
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
              <ContactButton language={language} />
            </Grid>
            <Grid item>
              <ScrollToTopComponent />
            </Grid>
          </Grid>
        </Box>
      </Grow>
    )
  }

  return <></>
}

export default ButtonBar
