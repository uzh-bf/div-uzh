import { Grid } from '@mui/material'
import IconTile from './IconTile'
import useIcons from './useIcons'

function IconsGrid() {
  const icons = useIcons()

  return (
    <Grid container>
      {icons.map((icon) => (
        <Grid
          key={icon.id}
          size={{
            xs: 12,
            sm: 6,
            md: 4,
            lg: 3,
          }}
        >
          <IconTile icon={icon} />
        </Grid>
      ))}
    </Grid>
  )
}

export default IconsGrid
