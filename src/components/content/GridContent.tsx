import { Grid, Typography } from '@mui/material'
import { GridBlocksSimpleSite } from '../../lib/types'

function GridContent({ content }: { content: GridBlocksSimpleSite }) {
  return (
    <Grid container spacing={3}>
      {content.gridElements.map((gridElement) => (
        <Grid
          key={gridElement.name}
          size={{
            xs: 12,
            sm: 6,
            md: 4,
            lg: 4,
          }}
        >
          <Typography variant="body1">
            <b>{gridElement.name}</b>
            <br />
            {gridElement.description}
          </Typography>
        </Grid>
      ))}
    </Grid>
  )
}

export default GridContent
