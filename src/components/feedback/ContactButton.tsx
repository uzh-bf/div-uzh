import { Button } from '@material-ui/core'
import FeedbackOutlinedIcon from '@material-ui/icons/FeedbackOutlined'
import React from 'react'
import ContactPopup from './ContactPopup'

interface ContactButtonProps {
  language: string
}
const ContactButton = ({ language }: ContactButtonProps) => {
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
