import Box from '@material-ui/core/Box'
import Button from '@material-ui/core/Button'
import React from 'react'
import saveSvgAsPng from 'save-svg-as-png'
import { icon_id } from './IconDetail'

const downloadIcon = (name: string, format: string, size: number) => {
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

interface DownloadButtonProps {
  name: string
  color: string
  format: string
  size: number
}
const DownloadButton = ({ name, color, format, size }: DownloadButtonProps) => {
  return (
    <Box style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <Button
        onClick={() => downloadIcon(name, format, size)}
        style={{ marginLeft: 'auto', marginRight: 0 }}
      >
        Download
      </Button>
    </Box>
  )
}

export default DownloadButton
