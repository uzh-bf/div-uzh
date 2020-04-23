import React, { useState } from "react"
import Button from "@material-ui/core/Button"
import Dialog from "@material-ui/core/Dialog"
import DialogTitle from "@material-ui/core/DialogTitle"
import DialogContent from "@material-ui/core/DialogContent"
import Box from "@material-ui/core/Box"
import IconDetail from "./IconDetail"
import { pickColor } from "../../lib/colorPicker"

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
  let color = pickColor(props.icon.name)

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