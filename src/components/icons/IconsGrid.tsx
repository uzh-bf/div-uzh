import { Grid } from '@mui/material'
import useIcons from './collection/useIcons'
import IconTile from './IconTile'

function IconsGrid({
  messages,
  locale,
}: {
  messages: Record<string, any>
  locale: string
}) {
  const icons = useIcons({ messages })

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
          <IconTile icon={icon} messages={messages} locale={locale} />
        </Grid>
      ))}
    </Grid>
  )
}

export default IconsGrid
