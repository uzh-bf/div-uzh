import { Grid2, Typography } from '@mui/material'
import { GridBlocksSimpleSite } from '../../lib/types'

function GridContent({ content }: { content: GridBlocksSimpleSite }) {
  return (
    <Grid2 container spacing={3}>
      {content.gridElements.map((gridElement) => (
        <Grid2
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
        </Grid2>
      ))}
    </Grid2>
  )
}

export default GridContent
