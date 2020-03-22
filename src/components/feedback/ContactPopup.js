import React from "react"
import Dialog from "@material-ui/core/Dialog"
import DialogActions from "@material-ui/core/DialogActions"
import DialogContent from "@material-ui/core/DialogContent"
import DialogContentText from "@material-ui/core/DialogContentText"
import DialogTitle from "@material-ui/core/DialogTitle"
import { Button, Grid } from "@material-ui/core"
import TextField from "@material-ui/core/TextField"

export default function SimpleDialog(props) {
  return (
    <Dialog onClose={props.onClose} open={props.open} PaperProps={{ square: true }}>
      <DialogTitle>Kontakt</DialogTitle>
      <DialogContent>
        <DialogContentText>
          Kennst du eine nützliches Tool, hast du Fragen zum Projekt oder Probleme mit der Website?<br/>
          Schreib uns eine Nachricht und wir melden uns bei dir.
        </DialogContentText>
        <form method="post" action="https://div-contact.ibf-devops.ch/contact">
          <Grid container direction={"column"} mx={"auto"} spacing={1}>
            <Grid item><TextField required fullWidth variant="filled" id="name" name="name" label="Name"/></Grid>
            <Grid item><TextField required fullWidth variant="filled" id="email" name="email" label="Email"
                                  type="email"/></Grid>
            <Grid item><TextField required multiline rowsMax={10} fullWidth variant="filled" id="msg" name="msg"
                                  label="Nachricht" type="text"/></Grid>
          </Grid>
          <DialogActions>
            <Button type="submit" onClick={props.onClose}>Senden</Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  )
}