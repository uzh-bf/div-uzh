import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogContentText from '@material-ui/core/DialogContentText'
import React, { useEffect } from 'react'
import DialogTitle from './CustomDialogHeader'

declare const window: any

interface ContactPopupProps {
  open: boolean
  onClose: any
  language: string
}

const SimpleDialog = ({ open, onClose, language }: ContactPopupProps) => {
  let title = ''
  let contentText: any

  if (language === 'en') {
    title = 'Contact'
    contentText = (
      <DialogContentText>
        Do you know a useful tool, have questions about the project or problems
        with the website?
        <br />
        Send us a message and we'll get back to you.
      </DialogContentText>
    )
  } else {
    title = 'Kontakt'
    contentText = (
      <DialogContentText>
        Kennst du ein nützliches Tool, hast du Fragen zum Projekt oder Probleme
        mit der Website?
        <br />
        Schreib uns eine Nachricht und wir melden uns bei dir.
      </DialogContentText>
    )
  }

  useEffect(() => {
    const s: any = document.createElement('script')
    const options = {
      id: 37,
      theme: 0,
      container: 'c7',
      form: '//www.bf-tools.uzh.ch/applications/easyforms/index.php?r=app%2Fembed',
    }
    s.type = 'text/javascript'
    s.src =
      'https://www.bf-tools.uzh.ch/applications/easyforms/static_files/js/form.widget.js'
    s.onload = s.onreadystatechange = function () {
      const rs = this.readyState
      if (rs) if (rs != 'complete') if (rs != 'loaded') return
      try {
        new window.EasyForms().initialize(options).display()
      } catch (e) {}
    }
    const scr = document.getElementsByTagName('script')[0]
    const par = scr.parentNode
    // @ts-ignore
    par.insertBefore(s, scr)
  })

  return (
    <Dialog onClose={() => onClose()} open={open} PaperProps={{ square: true }}>
      <DialogTitle onClose={() => onClose()}>{title}</DialogTitle>
      <script src="https://www.google.com/recaptcha/api.js" async defer />
      <DialogContent>
        {contentText}
        <div id="c7">
          Fill in the{' '}
          <a href="https://www.bf-tools.uzh.ch/applications/easyforms/index.php?r=app%2Fform&id=37">
            online form
          </a>
          .
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default SimpleDialog
