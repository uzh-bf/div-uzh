import { Grid2, MenuItem, TextField } from '@mui/material'
import IconColor from './IconColor'
import IconDownload from './IconDownload'

export const formats = ['PNG', 'SVG']
export const sizes = [16, 24, 32, 64, 128, 256, 512, 1024]
export const iconId = 'open_icon'

function IconSettings({
  name,
  color,
  setColor,
  format,
  setFormat,
  size,
  setSize,
  language,
}: {
  name: string
  color: string
  setColor: (newColor: string) => void
  format: string
  setFormat: (newFormat: string) => void
  size: number
  setSize: (newSize: number) => void
  language: string
}) {
  const colorText = language === 'en' ? 'Color' : 'Farbe'
  const formatText = language === 'en' ? 'Format' : 'Format'
  const sizeText = language === 'en' ? 'Size' : 'Grösse'

  return (
    <Grid2 container spacing={1}>
      <Grid2 size={12}>
        <TextField
          fullWidth
          label={colorText}
          variant="outlined"
          size="small"
          margin="dense"
          value={color}
          onChange={(event) => setColor(event.target.value)}
          sx={{
            '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
              {
                borderColor: 'black',
              },
            '& .MuiInputLabel-root.Mui-focused': {
              color: 'black',
            },
          }}
        />
      </Grid2>
      <Grid2 size={12}>
        <IconColor setColor={setColor} />
      </Grid2>
      <Grid2 size={12}>
        <TextField
          fullWidth
          select
          label={formatText}
          variant="outlined"
          size="small"
          margin="dense"
          value={format}
          onChange={(event) => setFormat(event.target.value)}
          sx={{
            '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
              {
                borderColor: 'black',
              },
            '& .MuiInputLabel-root.Mui-focused': {
              color: 'black',
            },
          }}
        >
          {formats.map((option) => (
            <MenuItem key={option} value={option}>
              {option}
            </MenuItem>
          ))}
        </TextField>
      </Grid2>
      <Grid2 size={12}>
        <TextField
          fullWidth
          select
          disabled={format === 'SVG'}
          variant="outlined"
          size="small"
          margin="dense"
          label={sizeText}
          value={size}
          onChange={(event) => setSize(parseInt(event.target.value, 10))}
          sx={{
            '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
              {
                borderColor: 'black',
              },
            '& .MuiInputLabel-root.Mui-focused': {
              color: 'black',
            },
          }}
        >
          {sizes.map((option) => (
            <MenuItem key={option} value={option}>
              {`${option}px`}
            </MenuItem>
          ))}
        </TextField>
      </Grid2>
      <Grid2 size={12}>
        <IconDownload iconId={iconId} name={name} format={format} size={size} />
      </Grid2>
    </Grid2>
  )
}

export default IconSettings
