import FeedbackOutlinedIcon from '@mui/icons-material/FeedbackOutlined'
import { Button } from '@mui/material'
import React from 'react'
import ContactPopup from './ContactPopup'

function ContactButton({ language }: { language: string }) {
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
      <ContactPopup
        open={open}
        onClose={() => setOpen(false)}
        language={language}
      />
    </>
  )
}

export default ContactButton
