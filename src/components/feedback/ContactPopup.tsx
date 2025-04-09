import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import DialogContentText from '@material-ui/core/DialogContentText'
import React, { useEffect } from 'react'
import CustomDialogHeader from './CustomDialogHeader'

function ContactPopup({
  open,
  onClose,
  language,
}: {
  open: boolean
  onClose: () => void
  language: string
}) {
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

    const handleScriptLoad = function handleScriptLoad() {
      const { readyState } = s
      if (readyState && readyState !== 'complete' && readyState !== 'loaded')
        return
      try {
        new (window as any).EasyForms().initialize(options).display()
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error('Error initializing EasyForms:', error)
      }
    }

    s.onload = handleScriptLoad
    s.onreadystatechange = handleScriptLoad
    const scr = document.getElementsByTagName('script')[0]
    const par = scr.parentNode
    // @ts-ignore
    par.insertBefore(s, scr)
  })

  return (
    <Dialog onClose={() => onClose()} open={open} PaperProps={{ square: true }}>
      <CustomDialogHeader onClose={() => onClose()}>
        {language === 'en' ? 'Contact' : 'Kontakt'}
      </CustomDialogHeader>
      <script src="https://www.google.com/recaptcha/api.js" async defer />
      <DialogContent>
        {language === 'en' ? (
          <DialogContentText>
            Do you know a useful tool, have questions about the project or
            problems with the website?
            <br />
            Send us a message and we&apos;ll get back to you.
          </DialogContentText>
        ) : (
          <DialogContentText>
            Kennst du ein nützliches Tool, hast du Fragen zum Projekt oder
            Probleme mit der Website?
            <br />
            Schreib uns eine Nachricht und wir melden uns bei dir.
          </DialogContentText>
        )}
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

export default ContactPopup
