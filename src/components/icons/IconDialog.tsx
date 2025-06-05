import { Dialog, DialogContent } from '@mui/material'
import useTranslations from '../../lib/useTranslations'
import CustomDialogHeader from '../feedback/CustomDialogHeader'
import IconDetail from './IconDetail'
import { IconBundleObject } from './useIcons'

function IconDialog({
  open,
  onClose,
  icon,
}: {
  open: boolean
  onClose: () => void
  icon: IconBundleObject
}) {
  const t = useTranslations()

  return (
    <Dialog onClose={onClose} open={open} PaperProps={{ square: true }}>
      <CustomDialogHeader onClose={onClose}>
        {`${t('icons.icon')}: ${icon.name}`}
      </CustomDialogHeader>
      <DialogContent sx={{ padding: 0 }}>
        <IconDetail icon={icon} />
      </DialogContent>
    </Dialog>
  )
}

export default IconDialog
