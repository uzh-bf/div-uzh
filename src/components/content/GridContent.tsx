import { Grid, Typography } from '@material-ui/core'
import React from 'react'

interface BlockContentProps {
  content: any
  color: string
}
const GridContent = ({ content, color }: BlockContentProps) => {
  let personsArr: any[]
  personsArr = []
  content.gridElements.forEach((gridElement: any) => {
    personsArr.push(
      <Grid item xs={12} sm={6} md={4} lg={4} key={gridElement.name}>
        <Typography variant="body1">
          <b>{gridElement.name}</b>
          <br />
          {gridElement.description}
        </Typography>
      </Grid>
    )
  })

  return (
    <Grid container spacing={3}>
      {personsArr}
    </Grid>
  )
}

export default GridContent
