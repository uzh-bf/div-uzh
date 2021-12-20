import Box from '@material-ui/core/Box'
import Button from '@material-ui/core/Button'
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import React, { useState } from 'react'
import DialogTitle from '../feedback/CustomDialogHeader'
import IconDetail from './IconDetail'

interface IconDialogProps {
  open: boolean
  onClose: any
  icon: any
  language: string
}
const IconDialog = ({ open, onClose, icon, language }: IconDialogProps) => {
  let iconName = ''

  if (language === 'en') {
    iconName = icon.nameEN
  } else {
    iconName = icon.name
  }

  return (
    <Dialog onClose={onClose} open={open} PaperProps={{ square: true }}>
      <DialogTitle onClose={onClose}>Icon: {iconName}</DialogTitle>
      <DialogContent>
        <IconDetail icon={icon} language={language} />
      </DialogContent>
    </Dialog>
  )
}

interface IconTileProps {
  icon: any
  language: string
}
const IconTile = ({ icon, language }: IconTileProps) => {
  const [open, setOpen] = useState(false)

  return (
    <Box>
      <Button
        style={{ width: '100%', paddingTop: '100%', position: 'relative' }}
        onClick={() => setOpen(true)}
      >
        <Box
          style={{ position: 'absolute', top: 0, left: 0, bottom: 0, right: 0 }}
        >
          {icon.icon()}
        </Box>
      </Button>
      <IconDialog
        open={open}
        onClose={() => setOpen(false)}
        icon={icon}
        language={language}
      />
    </Box>
  )
}

export default IconTile
