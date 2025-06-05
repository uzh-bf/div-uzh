import FeedbackOutlinedIcon from '@mui/icons-material/FeedbackOutlined'
import { Button } from '@mui/material'
import { useState } from 'react'
import ContactPopup from './ContactPopup'

function ContactButton() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <>
      <Button
        onClick={() => setModalOpen(true)}
        disableElevation
        variant="contained"
        color="secondary"
        className="h-[60px] w-[60px]"
      >
        <FeedbackOutlinedIcon />
      </Button>
      <ContactPopup open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  )
}

export default ContactButton
