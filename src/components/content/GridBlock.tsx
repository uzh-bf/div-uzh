import { Typography } from '@mui/material'
import { GridBlocksSimpleSite } from '../../lib/types'
import ContentRow from './ContentRow'
import GridContent from './GridContent'

function GridBlock({ gridBlock }: { gridBlock: GridBlocksSimpleSite }) {
  return (
    <ContentRow
      description={
        <Typography variant="body1">
          <b>{gridBlock.title}</b>
        </Typography>
      }
      content={<GridContent content={gridBlock} />}
    />
  )
}

export default GridBlock
