import React, { useState } from 'react'
import { detect } from 'detect-browser'
import axios from 'axios'
import Dialog from '@material-ui/core/Dialog'
import DialogActions from '@material-ui/core/DialogActions'
import DialogContent from '@material-ui/core/DialogContent'
import DialogContentText from '@material-ui/core/DialogContentText'
import { Button, Grid, Typography } from '@material-ui/core'
import TextField from '@material-ui/core/TextField'
import Checkbox from '@material-ui/core/Checkbox'
import FormControlLabel from '@material-ui/core/FormControlLabel'
import DialogTitle from './CustomDialogHeader'
import Attachment from './Attachment'

const site_key = '6Ld9QeQUAAAAAPX2QYBimNhaYmMkY1siqhx2wj5-'

export default function SimpleDialog(props) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [confirmation, setConfirmation] = useState(true)
  const [file, setFile] = useState(null)
  const [errorText, setErrorText] = useState('')

  const resetState = () => {
    setName('')
    setEmail('')
    setMessage('')
    setConfirmation(true)
    setFile(null)
    setErrorText('')
  }

  const postMessage = (event) => {
    event.preventDefault()
    let formData = createData()
    axios({
      method: 'post',
      url: 'https://div-contact.ibf-devops.ch/',
      data: formData,
      headers: { 'Content-Type': 'multipart/form-data' },
    })
      .then(function (response) {
        // handle success
        resetState()
        props.onClose()
      })
      .catch(function (error) {
        if (error.response && error.response.data.message) {
          setErrorText(error.response.data.message)
        } else {
          setErrorText(
            'E-Mail konnte nicht zugestellt werden. Versuchen Sie es später nochmal.'
          )
        }
      })
  }

  const createData = () => {
    let formData = new FormData()
    formData.append('name', name)
    formData.append('email', email)
    formData.append('message', message)
    formData.append('meta', detectSystem())
    formData.append('confirmation', confirmation.toString()) //hacky
    if (file) {
      formData.append('attachment', file)
    }
    return formData
  }

  const detectSystem = () => {
    let browser = detect()
    let currentUrl = typeof window !== 'undefined' ? window.location.href : ''
    let system = []
    system.push('Seite: ' + currentUrl)
    system.push('Browser: ' + browser.name + ' ' + browser.version)
    system.push('OS: ' + browser.os)
    return system.join('\n')
  }

  return (
    <Dialog
      onClose={props.onClose}
      open={props.open}
      PaperProps={{ square: true }}
    >
      <DialogTitle onClose={props.onClose}>Kontakt</DialogTitle>
      <script src="https://www.google.com/recaptcha/api.js" async defer />
      <DialogContent>
        <DialogContentText>
          Kennst du ein nützliches Tool, hast du Fragen zum Projekt oder
          Probleme mit der Website?
          <br />
          Schreib uns eine Nachricht und wir melden uns bei dir.
        </DialogContentText>
        <form onSubmit={postMessage}>
          <Grid container direction={'column'} mx={'auto'} spacing={1}>
            <Grid item>
              <TextField
                required
                fullWidth
                variant="outlined"
                name="name"
                label="Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </Grid>
            <Grid item>
              <TextField
                required
                fullWidth
                variant="outlined"
                name="email"
                label="E-Mail"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </Grid>
            <Grid item>
              <TextField
                required
                multiline
                rowsMax={10}
                fullWidth
                variant="outlined"
                name="msg"
                label="Nachricht"
                type="text"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
              />
            </Grid>
            <Grid item>
              <Attachment
                file={file}
                setFile={(file) => setFile(file)}
                setError={setErrorText}
              />
            </Grid>
            <Grid item>
              <Typography color={'error'}>{errorText}</Typography>
            </Grid>
          </Grid>
          <DialogActions>
            <FormControlLabel
              control={
                <Checkbox
                  checked={confirmation}
                  onChange={(e) => setConfirmation(e.target.checked)}
                />
              }
              label={'Bestätigungs E-Mail'}
            />
          </DialogActions>
          <DialogActions>
            <Button
              type="submit"
              className="g-recaptcha"
              data-sitekey={site_key}
              data-callback="onSubmit"
              disabled={!name || !email || !message}
            >
              Senden
            </Button>
          </DialogActions>
        </form>
      </DialogContent>
    </Dialog>
  )
}
