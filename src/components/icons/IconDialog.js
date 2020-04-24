import React, { useState } from "react"
import Button from "@material-ui/core/Button"
import Dialog from "@material-ui/core/Dialog"
import DialogContent from "@material-ui/core/DialogContent"
import MuiDialogTitle from "@material-ui/core/DialogTitle"
import Box from "@material-ui/core/Box"
import IconDetail from "./IconDetail"
import withStyles from "@material-ui/core/styles/withStyles"
import Typography from "@material-ui/core/Typography"
import IconButton from "@material-ui/core/IconButton"
import CloseIcon from "@material-ui/icons/Close"

const styles = (theme) => ({
  root: {
    margin: 0,
    padding: theme.spacing(2),
  },
  closeButton: {
    position: "absolute",
    right: theme.spacing(1),
    top: theme.spacing(1),
    color: theme.palette.grey[500],
  },
})

const DialogTitle = withStyles(styles)((props) => {
  const { children, classes, onClose, ...other } = props
  return (
    <MuiDialogTitle disableTypography className={classes.root} {...other}>
      <Typography variant="h6">{children}</Typography>
      {onClose ? (
        <IconButton aria-label="close" className={classes.closeButton} onClick={onClose}>
          <CloseIcon/>
        </IconButton>
      ) : null}
    </MuiDialogTitle>
  )
})

const IconDialog = (props) => {
  return (
    <Dialog onClose={props.onClose} open={props.open} PaperProps={{ square: true }}>
      <DialogTitle>Icon: {props.icon.name}</DialogTitle>
      <DialogContent>
        <IconDetail icon={props.icon}/>
      </DialogContent>
    </Dialog>
  )
}

export const IconTile = (props) => {
  const [open, setOpen] = useState(false)

  return (<Box>
    <Button style={{ borderRadius: 0, width: "100%", paddingTop: "100%", position: "relative" }}
            onClick={() => setOpen(true)}>
      <Box style={{ position: "absolute", top: 0, left: 0, bottom: 0, right: 0 }}>
        {props.icon.icon()}
      </Box>
    </Button>
    <IconDialog open={open} onClose={() => setOpen(false)} icon={props.icon}/>
  </Box>)
}