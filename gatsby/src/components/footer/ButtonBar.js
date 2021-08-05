import ContactButton from '../feedback/ContactButton'
import ScrollToTop from '../scroll/ScrollToTop'
import React, { useEffect, useState } from 'react'
import { Box, Grid, Grow } from '@material-ui/core'

function ButtonBar() {
  const [visible, setVisible] = useState(false)
  let toggleVisibility = () => {
    window.pageYOffset > 300 ? setVisible(true) : setVisible(false)
  }

  useEffect(() => {
    document.addEventListener('scroll', () => toggleVisibility())
  })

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
          <Grid container mx={'auto'} spacing={1}>
            <Grid item>
              <ContactButton />
            </Grid>
            <Grid item>
              <ScrollToTop />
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
