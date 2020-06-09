import React from "react"
import IconButton from "@material-ui/core/IconButton"
import AttachFileIcon from "@material-ui/icons/AttachFile"
import ClearIcon from "@material-ui/icons/Clear"
import TextField from "@material-ui/core/TextField"
import InputAdornment from "@material-ui/core/InputAdornment"

const Attachment = (props) => {
  const fileButton = (
    <IconButton component="label">
      <AttachFileIcon/>
      <input
        type="file"
        style={{ display: "none" }}
        accept={"image/*"}
        onChange={(e) => {
          if (e.target.files && e.target.files.length > 0) {
            if (e.target.files[0].size > 1572864) { //gleich wie auf dem mail server!
              props.setError("Die Datei ist zu gross. (max. 1.5MB)")
            } else {
              props.setFile(e.target.files[0])
              props.setError("")
            }
          }
        }}
      />
    </IconButton>
  )

  const clearButton = (
    <IconButton onClick={() => props.setFile(null)} disabled={!props.file}>
      <ClearIcon/>
    </IconButton>
  )

  return (
    <TextField fullWidth
               disabled
               variant="outlined"
               name="attachement"
               label="Screenshot/Anhang"
               value={props.file ? props.file.name : ""}
               onChange={() => {
               }}
               InputProps={{
                 startAdornment: <InputAdornment position="start">{fileButton}</InputAdornment>,
                 endAdornment: <InputAdornment position="end">{clearButton}</InputAdornment>,
               }}
    />
  )
}

export default Attachment