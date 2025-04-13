import { Grid, MenuItem, TextField } from '@mui/material'
import useTranslations from '../../lib/useTranslations'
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
  messages,
}: {
  name: string
  color: string
  setColor: (newColor: string) => void
  format: string
  setFormat: (newFormat: string) => void
  size: number
  setSize: (newSize: number) => void
  messages: Record<string, any>
}) {
  const t = useTranslations({ messages })

  return (
    <Grid container spacing={1}>
      <Grid size={12}>
        <TextField
          fullWidth
          label={t('icons.color')}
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
      </Grid>
      <Grid size={12}>
        <IconColor setColor={setColor} />
      </Grid>
      <Grid size={12}>
        <TextField
          fullWidth
          select
          label={t('icons.format')}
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
      </Grid>
      <Grid size={12}>
        <TextField
          fullWidth
          select
          disabled={format === 'SVG'}
          variant="outlined"
          size="small"
          margin="dense"
          label={t('icons.size')}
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
      </Grid>
      <Grid size={12}>
        <IconDownload
          iconId={iconId}
          name={name}
          format={format}
          size={size}
          messages={messages}
        />
      </Grid>
    </Grid>
  )
}

export default IconSettings
