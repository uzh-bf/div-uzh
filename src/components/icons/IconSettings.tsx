import Grid from '@material-ui/core/Grid'
import MenuItem from '@material-ui/core/MenuItem'
import TextField from '@material-ui/core/TextField'
import React from 'react'
import IconColor from './IconColor'
import DownloadButton from './IconDownload'

export const formats = ['PNG', 'SVG']
export const sizes = [16, 24, 32, 64, 128, 256, 512, 1024]

interface IconSettingsProps {
  name: string
  color: string
  setColor: any
  format: string
  setFormat: any
  size: number
  setSize: any
  language: string
}
const IconSettings = ({
  name,
  color,
  setColor,
  format,
  setFormat,
  size,
  setSize,
  language,
}: IconSettingsProps) => {
  let colorText = ''
  let formatText = ''
  let sizeText = ''

  if (language === 'en') {
    colorText = 'Color'
    formatText = 'Format'
    sizeText = 'Size'
  } else {
    colorText = 'Farbe'
    formatText = 'Format'
    sizeText = 'Grösse'
  }

  return (
    <Grid container spacing={1}>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label={colorText}
          variant="outlined"
          size="small"
          margin="dense"
          value={color}
          onChange={(event) => setColor(event.target.value)}
        />
      </Grid>
      <Grid item xs={12}>
        <IconColor color={color} setColor={setColor} />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          select
          label={formatText}
          variant="outlined"
          size="small"
          margin="dense"
          value={format}
          onChange={(event) => setFormat(event.target.value)}
        >
          {formats.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          select
          disabled={format === 'SVG'}
          variant="outlined"
          size="small"
          margin="dense"
          label={sizeText}
          value={size}
          onChange={(event) => setSize(event.target.value)}
        >
          {sizes.map((option) => (
            <MenuItem key={option} value={option}>
              {option + 'px'}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12}>
        <DownloadButton name={name} color={color} format={format} size={size} />
      </Grid>
    </Grid>
  )
}

export default IconSettings
