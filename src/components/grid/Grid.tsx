import { Box, Grid, Typography } from '@material-ui/core'
import React from 'react'
import { sortBy } from 'remeda'
import { searchByFilter, searchByTerm } from '../../lib/itemSearch'
import {
  MediaFilter,
  MediaFilterCategory,
  MediaPage,
  ToolFilter,
  ToolFilterCategory,
  ToolPage,
} from '../../lib/types'
import { SingleFilter } from '../filter/reducer'
import GridTile from './GridTile'

interface TileGridProps {
  pathFolder: 'media' | 'tools'
  selectedFilters: SingleFilter[]
  pagesData: MediaPage[] | ToolPage[]
  filterContent: MediaFilter[] | ToolFilter[]
  filterCategories: MediaFilterCategory[] | ToolFilterCategory[]
  searchTerm: string
  message: string
  language: string
}
function TileGrid({
  selectedFilters,
  pagesData,
  filterContent,
  filterCategories,
  searchTerm,
  message,
  pathFolder,
  language,
}: TileGridProps) {
  const result = React.useMemo(() => {
    let filteredData = searchByFilter({ selectedFilters, pagesData })

    if (searchTerm) {
      filteredData = searchByTerm(filteredData, searchTerm)
    }

    return sortBy(filteredData, (item) => item.title.toLowerCase())
  }, [selectedFilters, pagesData, searchTerm])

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
  }

  return (
    <Box textAlign="center">
      <Typography variant="subtitle1">{message}</Typography>
    </Box>
  )
}

export default TileGrid
