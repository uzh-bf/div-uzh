import { Box, Grid, Typography } from '@material-ui/core'
import React from 'react'
import { searchByFilter, searchByTerm } from '../../lib/itemSearch'
import GridTile from './GridTile'

interface TileGridProps {
  selectedData: any
  data: any
  filterContent: any
  filterCategories: any
  searchTerm: string
  message: string
  pathFolder: string
  language: string
}
function TileGrid({
  selectedData,
  data,
  filterContent,
  filterCategories,
  searchTerm,
  message,
  pathFolder,
  language,
}: TileGridProps) {
  let result = searchByFilter(selectedData, data)
  if (searchTerm) {
    result = searchByTerm(result, searchTerm)
  }
  result = result.sort(function (a: any, b: any) {
    if (a.title.toLowerCase() < b.title.toLowerCase()) return -1
    if (a.title.toLowerCase() > b.title.toLowerCase()) return 1
    return 0
  })
  if (result.length > 0) {
    return (
      <Grid container>
        {result.map((node: any) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={node.title}>
            <GridTile
              key={node.title}
              data={node}
              pathFolder={pathFolder}
              filterContent={filterContent}
              filterCategories={filterCategories}
              language={language}
            />
          </Grid>
        ))}
      </Grid>
    )
  } else {
    return (
      <Box textAlign="center">
        <Typography variant="subtitle1">{message}</Typography>
      </Box>
    )
  }
}

export default TileGrid
