import { Dialog, DialogContent, DialogContentText } from '@mui/material'
import { useEffect } from 'react'
import useTranslations from '../../lib/useTranslations'
import CustomDialogHeader from './CustomDialogHeader'

function ContactPopup({
  open,
  onClose,
  messages,
}: {
  open: boolean
  onClose: () => void
  messages: Record<string, any>
}) {
  const t = useTranslations({ messages })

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
        // TODO: (correct) "new (window as any).EasyForms().initialize(options).display()" throws next error
        new (window as any).EasyForms().initialize(options)
      } catch (error) {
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
        {t('contact.title')}
      </CustomDialogHeader>
      <script src="https://www.google.com/recaptcha/api.js" async defer />
      <DialogContent>
        <DialogContentText>{t('contact.message')}</DialogContentText>
        <div id="c7">
          <a href="https://www.bf-tools.uzh.ch/applications/easyforms/index.php?r=app%2Fform&id=37">
            {t('contact.fillInForm')}
          </a>
        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ContactPopup
