import React from "react"
import Button from "@material-ui/core/Button"
import { icon_id } from "./IconDetail"
import saveSvgAsPng from "save-svg-as-png"

const downloadIcon = (name, color, format, size) => {
  if (format === "SVG") {
    saveSvgAsPng.saveSvg(document.getElementById(icon_id), name.toLowerCase() + "_icon.svg")
  } else {
    saveSvgAsPng.saveSvgAsPng(document.getElementById(icon_id), name.toLowerCase() + "_icon.png", { scale: size / 512 })
  }
}

const DownloadButton = (props) => {
  return (<Button onClick={() => downloadIcon(props.name, props.color, props.format, props.size)}>Download</Button>)
}

export default DownloadButton