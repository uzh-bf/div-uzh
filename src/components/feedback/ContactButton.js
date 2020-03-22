import React from "react"
import { Button } from "@material-ui/core"
import MailOutlineIcon from "@material-ui/icons/MailOutline"
import ContactPopup from "./ContactPopup"

function ContactButton() {
  const [open, setOpen] = React.useState(false)

  return (
    <>
      <Button onClick={() => setOpen(true)} disableElevation variant="contained" color="secondary"
              style={{ borderRadius: 0, height: "60px", width: "60px" }}>
        <MailOutlineIcon/>
      </Button>
      <ContactPopup open={open} onClose={() => setOpen(false)}/>
    </>
  )
}

export default ContactButton