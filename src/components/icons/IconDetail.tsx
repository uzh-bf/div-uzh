import Box from '@material-ui/core/Box'
import Grid from '@material-ui/core/Grid'
import React, { useState } from 'react'
import IconSettings from './IconSettings'

export const icon_id = 'open_icon'
export const formats = ['PNG', 'SVG']
export const sizes = [16, 24, 32, 64, 128, 256, 512, 1024]

interface IconDetailProps {
  icon: any
  language: string
}
const IconDetail = ({ icon, language }: IconDetailProps) => {
  const [size, setSize] = useState(256)
  const [format, setFormat] = useState('PNG')
  const [color, setColor] = useState('#000000')
  let iconName = ''

  if (language === 'en') {
    iconName = icon.nameEN
  } else {
    iconName = icon.name
  }

  // white needs a special background
  return (
    <Grid container spacing={2}>
      <Grid item xs={12} sm={12} md={8} lg={8}>
        <Box bgcolor={color === '#FFFFFF' ? '#A9A9A9' : null}>
          {icon.icon(color, icon_id)}
        </Box>
      </Grid>
      <Grid item xs={12} sm={12} md={4} lg={4}>
        <IconSettings
          name={iconName}
          color={color}
          setColor={(color: string) => setColor(color)}
          format={format}
          setFormat={(format: string) => setFormat(format)}
          size={size}
          setSize={(size: number) => setSize(size)}
          language={language}
        />
      </Grid>
    </Grid>
  )
}

export default IconDetail
