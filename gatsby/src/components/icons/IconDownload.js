import React from 'react'
import Button from '@material-ui/core/Button'
import { icon_id } from './IconDetail'
import saveSvgAsPng from 'save-svg-as-png'
import Box from '@material-ui/core/Box'

const downloadIcon = (name, color, format, size) => {
  if (format === 'SVG') {
    saveSvgAsPng.saveSvg(
      document.getElementById(icon_id),
      name.toLowerCase() + '_icon.svg',
      { excludeCss: true }
    ) //wenn css nicht excluded wird, ist die komplette css data von der ganzen page im file
  } else {
    saveSvgAsPng.saveSvgAsPng(
      document.getElementById(icon_id),
      name.toLowerCase() + '_icon.png',
      { scale: size / 512 }
    )
  }
}

const DownloadButton = (props) => {
  return (
    <Box style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <Button
        onClick={() =>
          downloadIcon(props.name, props.color, props.format, props.size)
        }
        style={{ marginLeft: 'auto', marginRight: 0 }}
      >
        Download
      </Button>
    </Box>
  )
}

export default DownloadButton
