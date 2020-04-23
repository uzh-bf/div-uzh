import React from "react"
import { TwitterPicker } from "react-color"
import Grid from "@material-ui/core/Grid"
import MenuItem from "@material-ui/core/MenuItem"
import TextField from "@material-ui/core/TextField"
import DownloadButton from "./IconDownload"

const formats = ["PNG", "SVG"]
const sizes = [16, 24, 36, 64, 128, 256, 512]

const IconSettings = (props) => {
  return (
    <Grid container spacing={1}>
      <Grid item xs={12}>
        <TwitterPicker color={props.color} onChangeComplete={(color) => props.setColor(color.hex)} triangle={"hide"}
                       width={"100%"}/>
      </Grid>
      <Grid item xs={12}>
        <TextField fullWidth select label="Format" value={props.format}
                   onChange={(event) => props.setFormat(event.target.value)}>
          {formats.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12}>
        <TextField fullWidth select disabled={props.format === "SVG"} label="Grösse" value={props.size}
                   onChange={(event) => props.setSize(event.target.value)}>
          {sizes.map((option) => (
            <MenuItem key={option} value={option}>
              {option + "px"}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12}>
        <DownloadButton style={{ width: "100%" }} name={props.name} color={props.color} format={props.format}
                        size={props.size}/>
      </Grid>
    </Grid>
  )
}

export default IconSettings