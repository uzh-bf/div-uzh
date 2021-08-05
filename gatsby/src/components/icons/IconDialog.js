import React, { useState } from 'react'
import Button from '@material-ui/core/Button'
import Dialog from '@material-ui/core/Dialog'
import DialogContent from '@material-ui/core/DialogContent'
import Box from '@material-ui/core/Box'
import IconDetail from './IconDetail'
import DialogTitle from '../feedback/CustomDialogHeader'

const IconDialog = (props) => {
  return (
    <Dialog
      onClose={props.onClose}
      open={props.open}
      PaperProps={{ square: true }}
    >
      <DialogTitle onClose={props.onClose}>Icon: {props.icon.name}</DialogTitle>
      <DialogContent>
        <IconDetail icon={props.icon} />
      </DialogContent>
    </Dialog>
  )
}

export const IconTile = (props) => {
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
          {props.icon.icon()}
        </Box>
      </Button>
      <IconDialog
        open={open}
        onClose={() => setOpen(false)}
        icon={props.icon}
      />
    </Box>
  )
}
