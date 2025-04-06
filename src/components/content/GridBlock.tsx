import { Typography } from '@material-ui/core'
import React from 'react'
import { GridBlocksSimpleSite } from '../../lib/types'
import ContentRow from './ContentRow'
import GridContent from './GridContent'

function GridBlock({
  color,
  gridBlock,
}: {
  color: string
  gridBlock: GridBlocksSimpleSite
}) {
  return (
    <ContentRow
      description={
        <Typography variant="body1">
          <b>{gridBlock.title}</b>
        </Typography>
      }
      content={<GridContent color={color} content={gridBlock} />}
    />
  )
}

export default GridBlock
