import { Dialog, DialogContent } from '@mui/material'
import useTranslations from '../../lib/useTranslations'
import CustomDialogHeader from '../feedback/CustomDialogHeader'
import { IconBundleObject } from './collection/useIcons'
import IconDetail from './IconDetail'

function IconDialog({
  open,
  onClose,
  icon,
  messages,
  locale,
}: {
  open: boolean
  onClose: () => void
  icon: IconBundleObject
  messages: Record<string, any>
  locale: string
}) {
  const t = useTranslations({ messages })

  return (
    <Dialog onClose={onClose} open={open} PaperProps={{ square: true }}>
      <CustomDialogHeader onClose={onClose}>
        {t('icons.icon')}: {locale === 'en' ? icon.nameEN : icon.name}
      </CustomDialogHeader>
      <DialogContent sx={{ padding: 0 }}>
        <IconDetail icon={icon} messages={messages} locale={locale} />
      </DialogContent>
    </Dialog>
  )
}

export default IconDialog
