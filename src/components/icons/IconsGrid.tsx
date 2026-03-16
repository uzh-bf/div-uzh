import { Grid } from '@mui/material'
import IconTile from './IconTile'
import type { IconBundleObject } from './useIcons'

type IconsGridProps = {
  icons: IconBundleObject[]
}

function IconsGrid({ icons }: IconsGridProps) {
  return (
    <Grid container spacing={2}>
      {icons.map((icon) => (
        <Grid
          key={icon.id}
          size={{
            xs: 12,
            sm: 6,
            md: 4,
            lg: 2,
          }}
        >
          <IconTile icon={icon} />
        </Grid>
      ))}
    </Grid>
  )
}

export default IconsGrid
