import { Box, Button, Collapse, Grid } from '@material-ui/core'
import { makeStyles } from '@material-ui/core/styles'
import ClearOutlinedIcon from '@material-ui/icons/ClearOutlined'
import ExpandLessOutlinedIcon from '@material-ui/icons/ExpandLessOutlined'
import ExpandMoreOutlinedIcon from '@material-ui/icons/ExpandMoreOutlined'
import React, { useReducer, useState } from 'react'
import TileGrid from '../grid/Grid'
import Column from './FilterColumn'
import reducer, { addMedia, addTools, termMedia, termTools } from './reducer'
import Search from './Search'
import OwnTabs from './Tabs'

const useStyles = makeStyles(() => ({
  root: {
    flexGrow: 1,
    backgroundColor: 'white',
  },
}))

interface FilterProps {
  sourceArr: any
  frontMatterArr: any
  filenames: any
  language: string
}
function Filter({
  sourceArr,
  frontMatterArr,
  filenames,
  language,
}: FilterProps) {
  let initialState = {
    mediaFilter: [],
    mediaTerm: '',
    toolsFilter: [],
    toolsTerm: '',
    selectedTab: 'Medien',
  }

  if (localStorage.getItem('SelectedFilters') !== null) {
    const temp = localStorage.getItem('SelectedFilters')
    initialState = temp !== null ? JSON.parse(temp) : initialState
  }

  const [state, dispatch]: [any, React.Dispatch<any>] = useReducer(
    reducer,
    initialState
  )
  localStorage.setItem('SelectedFilters', JSON.stringify(state))
  const [expandFilter, setExpandFilter] = useState(true)
  const classes = useStyles()

  const mediaFilterCategories = frontMatterArr[0]
  const mediaFilterContent = frontMatterArr[1]
  const toolFilterCategories = frontMatterArr[2]
  const toolFilterContent = frontMatterArr[3]
  const mediaPagesfrontMatter = frontMatterArr[4]
  const toolPagesfrontMatter = frontMatterArr[5]

  let nothingFoundText = ''
  if (language === 'en') {
    nothingFoundText =
      "Oops... unfortunately we couldn't find a suitable medium for you!"
  } else {
    nothingFoundText =
      'Oops... leider konnten wir kein passendes Medium für dich finden!'
  }

  // Achtung die Namen der Variabeln "Media" und "Werkzeuge" werden direkt im UI verwendet!
  return (
    <OwnTabs
      selectedTab={state.selectedTab}
      dispatch={dispatch}
      tabs={{
        Medien: buildMediaTab(),
        Werkzeuge: buildToolsTab(),
      }}
      expand={() => showFilter()}
      language={language}
    />
  )

  function buildMediaTab() {
    return (
      <>
        {buildFilterTab(
          classes,
          mediaFilterCategories,
          mediaFilterContent,
          state.mediaFilter,
          (f: any) => dispatch(addMedia(f)),
          state.mediaTerm,
          (term: any) => dispatch(termMedia(term)),
          language
        )}
        <TileGrid
          key={'mediaTab'}
          selectedData={state.mediaFilter}
          data={mediaPagesfrontMatter}
          filterContent={mediaFilterContent}
          filterCategories={mediaFilterCategories}
          searchTerm={state.mediaTerm}
          message={nothingFoundText}
          pathFolder="media"
          language={language}
        />
      </>
    )
  }

  function buildToolsTab() {
    return (
      <>
        {buildFilterTab(
          classes,
          toolFilterCategories,
          toolFilterContent,
          state.toolsFilter,
          (f: any) => dispatch(addTools(f)),
          state.toolsTerm,
          (term: any) => dispatch(termTools(term)),
          language
        )}
        <TileGrid
          key={'toolTab'}
          selectedData={state.toolsFilter}
          data={toolPagesfrontMatter}
          filterContent={toolFilterContent}
          filterCategories={toolFilterCategories}
          searchTerm={state.toolsTerm}
          message={nothingFoundText}
          pathFolder="tools"
          language={language}
        />
      </>
    )
  }

  function buildFilterTab(
    classes: any,
    filterCategories: any,
    filterContent: any,
    selectedData: any,
    setFilter: any,
    searchTerm: string,
    setSearchTerm: any,
    language: string
  ) {
    return (
      <Box className={classes.root} marginBottom="1em">
        <Collapse in={expandFilter}>
          {buildFilterBox(
            filterCategories,
            filterContent,
            selectedData,
            setFilter,
            searchTerm,
            setSearchTerm,
            classes,
            language
          )}
        </Collapse>
        <Button
          onClick={() => setExpandFilter(!expandFilter)}
          style={{
            width: '100%',
            height: '30px',
          }}
        >
          {expandFilter ? (
            <ExpandLessOutlinedIcon />
          ) : (
            <ExpandMoreOutlinedIcon />
          )}
        </Button>
      </Box>
    )
  }

  function buildFilterBox(
    filterCategories: any,
    filterContent: any,
    selectedData: any,
    setFilter: any,
    searchTerm: string,
    setSearchTerm: any,
    classes: any,
    language: string
  ) {
    let clearFilterText = ''
    if (language === 'en') {
      clearFilterText = 'Clear Filters'
    } else {
      clearFilterText = 'Filter löschen'
    }

    return (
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
                language={language}
              />
            </div>
            <div style={{ justifyContent: 'flex-start' }}>
              <Button
                disabled={selectedData.length <= 0 && searchTerm === ''}
                onClick={() => resetFilter(setFilter, setSearchTerm)}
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
              const filterCopy = [...selectedData]
              filterCopy.push(identifier)
              setFilter(filterCopy)
            },
            (name: any) => {
              setFilter(selectedData.filter((fil: any) => fil.name !== name))
            },
            classes
          )}
        </Grid>
      </Box>
    )
  }

  function showFilter() {
    if (!expandFilter) {
      // don't want to trigger a re-render, might not be necessary
      setExpandFilter(true)
    }
  }

  function resetFilter(setFilter: any, setSearchTerm: any) {
    setFilter([])
    setSearchTerm('')
  }
}

function getFilterColumns(
  filterCategories: any,
  filterContent: any,
  selectedData: any,
  add: any,
  remove: any,
  classes: any
) {
  let columns: any[]
  columns = []
  filterCategories.forEach((category: any) => {
    if (category.mainfilter == false) {
      columns.push(
        <Grid item xs={12} sm={6} md={4} lg={3} key={category.name}>
          <Column
            category={category}
            filters={filterContent}
            add={add}
            remove={remove}
            selected={selectedData}
            classes={classes}
          />
        </Grid>
      )
      // main filter category is displayed in front of the others (which are ordered alphabetically)
    } else {
      let temp = (
        <Grid item xs={12} sm={6} md={4} lg={3} key={category.name}>
          <Column
            category={category}
            filters={filterContent}
            add={add}
            remove={remove}
            selected={selectedData}
            classes={classes}
          />
        </Grid>
      )

      columns = [temp, ...columns]
    }
  })
  return columns
}

export default Filter
