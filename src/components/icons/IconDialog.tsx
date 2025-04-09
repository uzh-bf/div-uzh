import Dialog from '@mui/material/Dialog'
import DialogContent from '@mui/material/DialogContent'
import CustomDialogHeader from '../feedback/CustomDialogHeader'
import { IconBundleObject } from './collection/useIcons'
import IconDetail from './IconDetail'

function IconDialog({
  open,
  onClose,
  icon,
  language,
}: {
  open: boolean
  onClose: () => void
  icon: IconBundleObject
  language: string
}) {
  return (
    <Dialog onClose={onClose} open={open} PaperProps={{ square: true }}>
      <CustomDialogHeader onClose={onClose}>
        Icon: {language === 'en' ? icon.nameEN : icon.name}
      </CustomDialogHeader>
      <DialogContent sx={{ padding: 0 }}>
        <IconDetail icon={icon} language={language} />
      </DialogContent>
    </Dialog>
  )
}

export default IconDialog
