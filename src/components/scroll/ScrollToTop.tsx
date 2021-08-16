import { Button } from '@material-ui/core'
import ExpandLessOutlinedIcon from '@material-ui/icons/ExpandLessOutlined'
import React from 'react'

const ScrollToTopComponent = () => {
  const scrollToTop = () => () =>
    window.scrollTo({ top: 0, behavior: 'smooth' })
  return (
    <Button
      onClick={scrollToTop()}
      disableElevation
      variant="contained"
      color="secondary"
      style={{ height: '60px', width: '60px' }}
    >
      <ExpandLessOutlinedIcon />
    </Button>
  )
}

export default ScrollToTopComponent
