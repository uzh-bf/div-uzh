import Box from '@material-ui/core/Box'
import Button from '@material-ui/core/Button'
import { push } from '@socialgouv/matomo-next'
import React from 'react'
import saveSvgAsPng from 'save-svg-as-png'
import { icon_id } from './IconDetail'

const downloadIcon = (name: string, format: string, size: number) => {
  if (format === 'SVG') {
    saveSvgAsPng.saveSvg(
      document.getElementById(icon_id),
      `${name.toLowerCase()}_icon.svg`,
      { excludeCss: true }
    )
  } else {
    saveSvgAsPng.saveSvgAsPng(
      document.getElementById(icon_id),
      `${name.toLowerCase()}_icon.png`,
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
const DownloadButton = ({ name, color, format, size }: DownloadButtonProps) => (
  <Box style={{ display: 'flex', justifyContent: 'flex-end' }}>
    <Button
      onClick={() => {
        downloadIcon(name, format, size)
        push([
          'trackEvent',
          'Icons',
          `Icon ${name} downloaded`,
          `Format: ${format}, Size: ${size}`,
        ])
      }}
      style={{ marginLeft: 'auto', marginRight: 0 }}
    >
      Download
    </Button>
  </Box>
)

export default DownloadButton
