import React, { useState } from 'react'
import IconSettings from './IconSettings'
import Grid from '@material-ui/core/Grid'
import Box from '@material-ui/core/Box'

export const icon_id = 'open_icon'
export const formats = ['PNG', 'SVG']
export const sizes = [16, 24, 32, 64, 128, 256, 512, 1024]

const IconDetail = (props) => {
  const [size, setSize] = useState(256)
  const [format, setFormat] = useState('PNG')
  const [color, setColor] = useState('#000000')

  //white needs a special background
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={12} md={8} lg={8}>
        <Box bgcolor={color === '#FFFFFF' ? '#A9A9A9' : null}>
          {props.icon.icon(color, icon_id)}
        </Box>
      </Grid>
      <Grid item xs={12} sm={12} md={4} lg={4}>
        <IconSettings
          name={props.icon.name}
          color={color}
          setColor={(color) => setColor(color)}
          format={format}
          setFormat={(format) => setFormat(format)}
          size={size}
          setSize={(size) => setSize(size)}
        />
      </Grid>
    </Grid>
  )
}

export default IconDetail
