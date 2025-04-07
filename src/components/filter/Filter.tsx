import { Box, Button, Collapse, Grid } from '@material-ui/core'
import ClearOutlinedIcon from '@material-ui/icons/ClearOutlined'
import ExpandLessOutlinedIcon from '@material-ui/icons/ExpandLessOutlined'
import ExpandMoreOutlinedIcon from '@material-ui/icons/ExpandMoreOutlined'
import React, { useReducer, useState } from 'react'
import {
  MediaFilter,
  MediaFilterCategory,
  MediaPage,
  ToolFilter,
  ToolFilterCategory,
  ToolPage,
} from '../../lib/types'
import TileGrid from '../grid/Grid'
import Column from './FilterColumn'
import reducer, {
  addMedia,
  addTools,
  FilterAction,
  FilterState,
  termMedia,
  termTools,
} from './reducer'
import Search from './Search'
import Tabs from './Tabs'

function FilterTab({
  filterCategories,
  filterContent,
  selectedData,
  setFilter,
  searchTerm,
  setSearchTerm,
  language,
}: {
  filterCategories: any[]
  filterContent: any[]
  selectedData: { name: string; [key: string]: any }[] // TODO: Define filter data properties better
  setFilter: (data: any) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
  language: string
}) {
  const [expandFilter, setExpandFilter] = useState(true)

  return (
    <Box
      style={{
        flexGrow: 1,
        backgroundColor: 'white',
      }}
      marginBottom="1em"
    >
      <Collapse in={expandFilter}>
        <FilterBox
          filterCategories={filterCategories}
          filterContent={filterContent}
          selectedData={selectedData}
          setFilter={setFilter}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          language={language}
        />
      </Collapse>
      <Button
        onClick={() => setExpandFilter(!expandFilter)}
        style={{
          width: '100%',
          height: '30px',
        }}
      >
        {expandFilter ? <ExpandLessOutlinedIcon /> : <ExpandMoreOutlinedIcon />}
      </Button>
    </Box>
  )
}

function FilterBox({
  filterCategories,
  filterContent,
  selectedData,
  setFilter,
  searchTerm,
  setSearchTerm,
  language,
}: {
  filterCategories: any[]
  filterContent: any[]
  selectedData: { name: string; [key: string]: any }[]
  setFilter: (data: any) => void
  searchTerm: string
  setSearchTerm: (term: string) => void
  language: string
}) {
  const clearFilterText = language === 'en' ? 'Clear Filters' : 'Filter löschen'

  const resetFilter = () => {
    setFilter([])
    setSearchTerm('')
  }

  return (
    <Box padding="1em 1em 1em 1em">
      <Box padding="1em 0 1.5em 0">
        <Grid container justifyContent="space-between" alignItems="flex-start">
          <div style={{ justifyContent: 'flex-start' }}>
            <Search
              value={searchTerm}
              onChange={setSearchTerm}
              language={language}
            />
          </div>
          <div style={{ justifyContent: 'flex-start' }}>
            <Button
              disabled={selectedData.length <= 0 && searchTerm === ''}
              onClick={resetFilter}
            >
              <ClearOutlinedIcon style={{ marginRight: '10px' }} />{' '}
              {clearFilterText}
            </Button>
          </div>
        </Grid>
      </Box>
      <Grid container spacing={3}>
        {getFilterColumns(
          filterCategories,
          filterContent,
          selectedData,
          (identifier: any) => {
            setFilter([...selectedData, identifier])
          },
          (name: any) => {
            setFilter(selectedData.filter((fil: any) => fil.name !== name))
          }
        )}
      </Grid>
    </Box>
  )
}

function getFilterColumns(
  filterCategories: any,
  filterContent: any,
  selectedData: any,
  add: any,
  remove: any
) {
  let columns: any[] = []

  filterCategories.forEach((category: any) => {
    if (category.mainfilter === false) {
      columns.push(
        <Grid item xs={12} sm={6} md={4} lg={3} key={category.name}>
          <Column
            category={category}
            filters={filterContent}
            add={add}
            remove={remove}
            selected={selectedData}
          />
        </Grid>
      )
      // main filter category is displayed in front of the others (which are ordered alphabetically)
    } else {
      columns = [
        <Grid item xs={12} sm={6} md={4} lg={3} key={category.name}>
          <Column
            category={category}
            filters={filterContent}
            add={add}
            remove={remove}
            selected={selectedData}
          />
        </Grid>,
        ...columns,
      ]
    }
  })

  return columns
}

function Filter({
  mediaFilterCategories,
  mediaFilters,
  toolFilterCategories,
  toolFilters,
  mediaPages,
  toolPages,
  language,
}: {
  mediaFilterCategories: MediaFilterCategory[]
  mediaFilters: MediaFilter[]
  toolFilterCategories: ToolFilterCategory[]
  toolFilters: ToolFilter[]
  mediaPages: MediaPage[]
  toolPages: ToolPage[]
  language: string
}) {
  // TODO: replace this status management with useLocalStorage from useHooks as soon as switch to React 18 has been successful
  let initialState: FilterState = {
    mediaFilter: [],
    mediaTerm: '',
    toolsFilter: [],
    toolsTerm: '',
    selectedTab: 'media', // media and tool tab are available
  }

  if (
    typeof window !== 'undefined' &&
    localStorage.getItem('SelectedFilters') !== null
  ) {
    const temp = localStorage.getItem('SelectedFilters')
    initialState = temp !== null ? JSON.parse(temp) : initialState

    // Update any old tab values to new names
    if (initialState.selectedTab === 'Medien') {
      initialState.selectedTab = 'media'
    } else if (initialState.selectedTab === 'Werkzeuge') {
      initialState.selectedTab = 'tools'
    }
  }

  const [state, dispatch] = useReducer<
    React.Reducer<FilterState, FilterAction>
  >(reducer, initialState)

  if (typeof window !== 'undefined') {
    localStorage.setItem('SelectedFilters', JSON.stringify(state))
  }

  const [expandFilter, setExpandFilter] = useState(true)

  const nothingFoundText =
    language === 'en'
      ? "Oops... unfortunately we couldn't find a suitable medium for you!"
      : 'Oops... leider konnten wir kein passendes Medium für dich finden!'

  const showFilter = () => {
    if (!expandFilter) {
      setExpandFilter(true)
    }
  }

  // Define the tabs content with their new names ('media', 'tools')
  const tabsContent = {
    media: (
      <>
        <FilterTab
          filterCategories={mediaFilterCategories}
          filterContent={mediaFilters}
          selectedData={state.mediaFilter}
          setFilter={(f: any) => dispatch(addMedia(f))}
          searchTerm={state.mediaTerm}
          setSearchTerm={(term: string) => dispatch(termMedia(term))}
          language={language}
        />
        <TileGrid
          selectedData={state.mediaFilter}
          data={mediaPages}
          filterContent={mediaFilters}
          filterCategories={mediaFilterCategories}
          searchTerm={state.mediaTerm}
          message={nothingFoundText}
          pathFolder="media"
          language={language}
        />
      </>
    ),
    tools: (
      <>
        <FilterTab
          filterCategories={toolFilterCategories}
          filterContent={toolFilters}
          selectedData={state.toolsFilter}
          setFilter={(f: any) => dispatch(addTools(f))}
          searchTerm={state.toolsTerm}
          setSearchTerm={(term: string) => dispatch(termTools(term))}
          language={language}
        />
        <TileGrid
          selectedData={state.toolsFilter}
          data={toolPages}
          filterContent={toolFilters}
          filterCategories={toolFilterCategories}
          searchTerm={state.toolsTerm}
          message={nothingFoundText}
          pathFolder="tools"
          language={language}
        />
      </>
    ),
  }

  return (
    <Tabs
      selectedTab={state.selectedTab}
      dispatch={dispatch}
      tabs={tabsContent}
      expand={showFilter}
      language={language}
    >
      {tabsContent[state.selectedTab as keyof typeof tabsContent]}
    </Tabs>
  )
}

export default Filter
