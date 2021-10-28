import React from 'react'
import Grid from '@material-ui/core/Grid'
import MenuItem from '@material-ui/core/MenuItem'
import TextField from '@material-ui/core/TextField'
import DownloadButton from './IconDownload'
import IconColor from './IconColor'
import { formats, sizes } from './IconDetail'

const IconSettings = (props) => {
  return (
    <Grid container spacing={1}>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="Farbe"
          variant="outlined"
          size="small"
          margin="dense"
          value={props.color}
          onChange={(event) => props.setColor(event.target.value)}
        />
      </Grid>
      <Grid item xs={12}>
        <IconColor color={props.color} setColor={props.setColor} />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          select
          label="Format"
          variant="outlined"
          size="small"
          margin="dense"
          value={props.format}
          onChange={(event) => props.setFormat(event.target.value)}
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
          disabled={props.format === 'SVG'}
          variant="outlined"
          size="small"
          margin="dense"
          label="Grösse"
          value={props.size}
          onChange={(event) => props.setSize(event.target.value)}
        >
          {sizes.map((option) => (
            <MenuItem key={option} value={option}>
              {option + 'px'}
            </MenuItem>
          ))}
        </TextField>
      </Grid>
      <Grid item xs={12}>
        <DownloadButton
          style={{ width: '100%' }}
          name={props.name}
          color={props.color}
          format={props.format}
          size={props.size}
        />
      </Grid>
    </Grid>
  )
}

export default IconSettings
