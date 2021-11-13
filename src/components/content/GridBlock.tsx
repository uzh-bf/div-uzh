import { Typography } from '@material-ui/core'
import React from 'react'
import ContentRow from './ContentRow'
import GridContent from './GridContent'

interface BlockProps {
  color: string
  index: number
  frontMatter: any
}
const GridBlock = ({ color, index, frontMatter }: BlockProps) => {
  return (
    <ContentRow
      desc={
        <Typography variant="body1">
          <b>{frontMatter.gridBlocks[index].title}</b>
        </Typography>
      }
      content={
        <GridContent color={color} content={frontMatter.gridBlocks[index]} />
      }
    />
  )
}

export default GridBlock
