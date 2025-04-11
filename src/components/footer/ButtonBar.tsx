import { Box, Grid2, Grow } from '@mui/material'
import { useEffect, useState } from 'react'
import ContactButton from '../feedback/ContactButton'
import ScrollToTopComponent from '../scroll/ScrollToTop'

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
          <Grid2 container spacing={1}>
            <Grid2>
              <ContactButton language={language} />
            </Grid2>
            <Grid2>
              <ScrollToTopComponent />
            </Grid2>
          </Grid2>
        </Box>
      </Grow>
    );
  }

  return <></>
}

export default ButtonBar
