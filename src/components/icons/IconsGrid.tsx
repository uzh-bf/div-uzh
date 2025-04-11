import { Grid2 } from '@mui/material'
import useIcons from './collection/useIcons'
import IconTile from './IconTile'

function IconsGrid({ language }: { language: string }) {
  const icons = useIcons()

  return (
    <Grid2 container>
      {icons.map((icon) => (
        <Grid2
          key={icon.name}
          size={{
            xs: 12,
            sm: 6,
            md: 4,
            lg: 3,
          }}
        >
          <IconTile icon={icon} language={language} />
        </Grid2>
      ))}
    </Grid2>
  )
}

export default IconsGrid
