import CloseIcon from '@mui/icons-material/Close'
import { DialogTitle, IconButton, Typography } from '@mui/material'
import { createStyles } from '@mui/styles'
import withStyles from '@mui/styles/withStyles'
import React from 'react'

// TODO: migrate this component to a newer setting with function definition consistent with the other functional components and included (once material UI has been updated to the newest version)
const styles = (theme: any) =>
  createStyles({
    root: {
      margin: 0,
      padding: theme.spacing(2),
    },
    closeButton: {
      position: 'absolute',
      right: theme.spacing(1),
      top: theme.spacing(1),
      color: theme.palette.grey[500],
    },
  })

const CustomDialogHeader = withStyles(styles)(
  ({
    classes,
    onClose,
    children,
  }: {
    classes?: any
    onClose: () => void
    children?: React.ReactNode
  }) => (
    <DialogTitle className={classes.root}>
      <Typography variant="h6">{children}</Typography>
      {onClose ? (
        <IconButton
          aria-label="close"
          className={classes.closeButton}
          onClick={onClose}
          size="large"
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  )
)

export default CustomDialogHeader
