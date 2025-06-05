import { Box, Grid, Grow } from '@mui/material'
import { useEffect, useState } from 'react'
import ContactButton from '../feedback/ContactButton'
import ScrollToTopComponent from '../scroll/ScrollToTop'

function ButtonBar({ messages }: { messages: Record<string, any> }) {
  const [visible, setVisible] = useState(false)
  const toggleVisibility = () => setVisible(window.pageYOffset > 300)

  useEffect(() => {
    document.addEventListener('scroll', () => toggleVisibility())
    return () => window.removeEventListener('scroll', () => toggleVisibility())
  }, [])

  if (visible) {
    return (
      <Grow in mountOnEnter unmountOnExit>
        <Box className="fixed bottom-8 right-8">
          <Grid container spacing={1}>
            <Grid>
              <ContactButton messages={messages} />
            </Grid>
            <Grid>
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
