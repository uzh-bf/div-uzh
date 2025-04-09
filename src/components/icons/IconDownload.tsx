import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { push } from '@socialgouv/matomo-next'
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
    <Box className="flex justify-end">
      <Button
        className="text-black hover:bg-gray-100"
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
