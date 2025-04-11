import { Box, Grid2, Typography } from '@mui/material'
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

function TileGrid({
  selectedFilters,
  pagesData,
  filterContent,
  filterCategories,
  searchTerm,
  message,
  pathFolder,
  language,
}: {
  pathFolder: 'media' | 'tools'
  selectedFilters: SingleFilter[]
  pagesData: MediaPage[] | ToolPage[]
  filterContent: MediaFilter[] | ToolFilter[]
  filterCategories: MediaFilterCategory[] | ToolFilterCategory[]
  searchTerm: string
  message: string
  language: string
}) {
  const result = React.useMemo(() => {
    let filteredData = searchByFilter({ selectedFilters, pagesData })

    if (searchTerm) {
      filteredData = searchByTerm(filteredData, searchTerm)
    }

    return sortBy(filteredData, (item) => item.title.toLowerCase())
  }, [selectedFilters, pagesData, searchTerm])

  if (result.length > 0) {
    return (
      <Grid2 container>
        {result.map((page) => (
          <Grid2
            key={page.title}
            size={{
              xs: 12,
              sm: 6,
              md: 4,
              lg: 3,
            }}
          >
            <GridTile
              key={page.title}
              page={page}
              pathFolder={pathFolder}
              filterContent={filterContent}
              filterCategories={filterCategories}
              language={language}
            />
          </Grid2>
        ))}
      </Grid2>
    )
  }

  return (
    <Box textAlign="center">
      <Typography variant="subtitle1">{message}</Typography>
    </Box>
  )
}

export default TileGrid
