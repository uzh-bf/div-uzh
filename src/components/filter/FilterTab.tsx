import ClearOutlinedIcon from '@mui/icons-material/ClearOutlined'
import ExpandLessOutlinedIcon from '@mui/icons-material/ExpandLessOutlined'
import ExpandMoreOutlinedIcon from '@mui/icons-material/ExpandMoreOutlined'
import { Box, Button, Collapse, Grid } from '@mui/material'
import clsx from 'clsx'
import { useState } from 'react'
import { sortBy } from 'remeda'
import {
  MediaFilter,
  MediaFilterCategory,
  ToolFilter,
  ToolFilterCategory,
} from '../../lib/types'
import useTranslations from '../../lib/useTranslations'
import Column from './FilterColumn'
import { SingleFilter } from './reducer'
import Search from './Search'

function FilterTab({
  filterCategories,
  filterContent,
  selectedData,
  setFilter,
  searchTerm,
  setSearchTerm,
  messages,
}: {
  filterCategories: (MediaFilterCategory | ToolFilterCategory)[]
  filterContent: (MediaFilter | ToolFilter)[]
  selectedData: SingleFilter[]
  setFilter: (newFilters: SingleFilter[]) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
  messages: Record<string, any>
}) {
  const t = useTranslations({ messages })
  const [expandFilter, setExpandFilter] = useState(true)
  const orderedFilterCategories = sortBy(
    filterCategories,
    (category) => !category.mainfilter
  ) // display main filters first (true values first)

  return (
    <Box
      style={{
        flexGrow: 1,
        backgroundColor: 'white',
      }}
      marginBottom="1em"
    >
      <Collapse in={expandFilter}>
        <Box padding="1em 1em 1em 1em">
          <Box padding="1em 0 1.5em 0">
            <Grid
              container
              justifyContent="space-between"
              alignItems="flex-start"
            >
              <div style={{ justifyContent: 'flex-start' }}>
                <Search
                  value={searchTerm}
                  onChange={setSearchTerm}
                  placeholder={t('toolbox.filters.search')}
                />
              </div>
              <div style={{ justifyContent: 'flex-start' }}>
                <Button
                  disabled={selectedData.length <= 0 && searchTerm === ''}
                  onClick={() => {
                    setFilter([])
                    setSearchTerm('')
                  }}
                  className={clsx(
                    selectedData.length > 0 || searchTerm !== ''
                      ? 'text-black hover:bg-gray-100'
                      : ''
                  )}
                >
                  <ClearOutlinedIcon className="mr-2.5" />
                  {t('toolbox.filters.clearFilters')}
                </Button>
              </div>
            </Grid>
          </Box>
          <Grid container spacing={3}>
            {orderedFilterCategories.map((category) => (
              <Grid
                key={category.name}
                size={{
                  xs: 12,
                  sm: 6,
                  md: 4,
                  lg: 3,
                }}
              >
                <Column
                  category={category}
                  filters={filterContent}
                  add={(identifier: SingleFilter) => {
                    setFilter([...selectedData, identifier])
                  }}
                  remove={(name: string) => {
                    setFilter(
                      selectedData.filter(
                        (activeFilter: SingleFilter) =>
                          activeFilter.name !== name
                      )
                    )
                  }}
                  selected={selectedData}
                />
              </Grid>
            ))}
          </Grid>
        </Box>
      </Collapse>
      <Button
        onClick={() => setExpandFilter(!expandFilter)}
        className="h-6 w-full hover:bg-gray-100"
      >
        {expandFilter ? (
          <ExpandLessOutlinedIcon className="text-black" />
        ) : (
          <ExpandMoreOutlinedIcon className="text-black" />
        )}
      </Button>
    </Box>
  )
}

export default FilterTab
