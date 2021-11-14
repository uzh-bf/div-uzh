import { Grid, Typography } from '@material-ui/core'
import React from 'react'
import ColumnBlock from './ColumnBlock'
import ContentRow from './ContentRow'

interface BlockProps {
  color: string
  index: number
  frontMatter: any
}

const MultiColumnBlock = ({ color, index, frontMatter }: BlockProps) => {
  return (
    <ContentRow
      desc={
        <Typography variant="body1">
          <b>{frontMatter.multiColumnBlocks[index].title}</b>
        </Typography>
      }
      content={
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <ColumnBlock
              content={frontMatter.multiColumnBlocks[index].elements_content[0]}
              color={color}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <ColumnBlock
              content={frontMatter.multiColumnBlocks[index].elements_content[1]}
              color={color}
            />
          </Grid>
          <Grid item xs={12} sm={6} md={4} lg={4}>
            <ColumnBlock
              content={frontMatter.multiColumnBlocks[index].elements_content[2]}
              color={color}
            />
          </Grid>
        </Grid>
      }
    />
  )
}

export default MultiColumnBlock
