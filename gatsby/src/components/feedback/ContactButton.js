import React from 'react'
import { Button } from '@material-ui/core'
import FeedbackOutlinedIcon from '@material-ui/icons/FeedbackOutlined'
import ContactPopup from './ContactPopup'

function ContactButton() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button
        onClick={() => setOpen(true)}
        disableElevation
        variant="contained"
        color="secondary"
        style={{ height: '60px', width: '60px' }}
      >
        <FeedbackOutlinedIcon />
      </Button>
      <ContactPopup open={open} onClose={() => setOpen(false)} />
    </>
  )
}

export default ContactButton
