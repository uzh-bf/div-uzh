import Box from '@material-ui/core/Box'
import CardActionArea from '@material-ui/core/CardActionArea'
import Grid from '@material-ui/core/Grid'
import React from 'react'

const colors = [
  '#FFFFFF',
  '#FEDE00',
  '#DC6027',
  '#C00000',
  '#A3ADB7',
  '#91C34A',
  '#2A7F62',
  '#0B82A0',
  '#0028A5',
  '#000000',
]

//white gets a special border so it can be seen
const getStyleByColor = (color: string) => {
  return color === '#FFFFFF'
    ? {
        position: 'absolute',
        top: 0,
        left: 0,
        bottom: 0,
        right: 0,
        border: '1px solid #A9A9A9',
      }
    : { position: 'absolute', top: 0, left: 0, bottom: 0, right: 0 }
}

interface IconColorProps {
  color: string
  setColor: any
}
const IconColor = ({ color, setColor }: IconColorProps) => {
  return (
    <Grid container spacing={1}>
      {colors.map((color) => (
        <Grid item style={{ width: '20%' }} key={color}>
          <CardActionArea
            onClick={() => setColor(color)}
            style={{
              borderRadius: 0,
              width: '100%',
              paddingTop: '100%',
              position: 'relative',
            }}
          >
            <Box
              /* @ts-ignore */ bgcolor={color}
              style={getStyleByColor(color)}
            />
          </CardActionArea>
        </Grid>
      ))}
    </Grid>
  )
}

export default IconColor
