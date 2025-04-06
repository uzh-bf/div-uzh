import Box from '@material-ui/core/Box'
import Button from '@material-ui/core/Button'
import { push } from '@socialgouv/matomo-next'
import React from 'react'
import saveSvgAsPng from 'save-svg-as-png'

function IconDownload({
  iconId,
  name,
  format,
  size,
}: {
  iconId: string
  name: string
  format: string
  size: number
}) {
  return (
    <Box style={{ display: 'flex', justifyContent: 'flex-end' }}>
      <Button
        onClick={() => {
          if (format === 'SVG') {
            saveSvgAsPng.saveSvg(
              document.getElementById(iconId),
              `${name.toLowerCase()}_icon.svg`,
              { excludeCss: true }
            )
          } else {
            saveSvgAsPng.saveSvgAsPng(
              document.getElementById(iconId),
              `${name.toLowerCase()}_icon.png`,
              { scale: size / 512 }
            )
          }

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
}

export default IconDownload
