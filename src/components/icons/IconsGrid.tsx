import Grid from '@material-ui/core/Grid'
import React from 'react'
import useIcons from './collection/useIcons'
import IconTile from './IconTile'

function IconsGrid({ language }: { language: string }) {
  const icons = useIcons()

  return (
    <Grid container>
      {icons.map((icon) => (
        <Grid item xs={12} sm={6} md={4} lg={3} key={icon.name}>
          <IconTile icon={icon} language={language} />
        </Grid>
      ))}
    </Grid>
  )
}

export default IconsGrid
