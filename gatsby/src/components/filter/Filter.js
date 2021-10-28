import React, { useState, useContext } from 'react'
import { makeStyles } from '@material-ui/core/styles'
import ClearOutlinedIcon from '@material-ui/icons/ClearOutlined'
import ExpandLessOutlinedIcon from '@material-ui/icons/ExpandLessOutlined'
import ExpandMoreOutlinedIcon from '@material-ui/icons/ExpandMoreOutlined'
import { Box, Button, Collapse, Grid } from '@material-ui/core'
import { useMediaFilterQuery } from '../../hooks/MediaFilterHook'
import { useToolsFilterQuery } from '../../hooks/ToolsFilterHook'
import { useToolsQuery } from '../../hooks/ToolsHook'
import { useMediaQuery } from '../../hooks/MediaHook'
import { Context } from '../../state/Store'
import Column from './FilterColumn'
import TileGrid from '../grid/Grid'
import OwnTabs from './Tabs'

import { addMedia, addTools, termMedia, termTools } from '../../state/reducer'
import Search from './Search'

const useStyles = makeStyles(() => ({
  root: {
    flexGrow: 1,
    backgroundColor: 'white',
  },
}))

function Filter() {
  const [
    { selectedTab, mediaFilter, mediaTerm, toolsFilter, toolsTerm },
    dispatch,
  ] = useContext(Context)

  const [expandFilter, setExpandFilter] = useState(true)
  const classes = useStyles()

  const mediaFilterSettings = useMediaFilterQuery()
  const toolsFilterSettings = useToolsFilterQuery()

  // Achtung die Namen der Variabeln "Media" und "Werkzeuge" werden direkt im UI verwendet!
  return (
    <OwnTabs
      selectedTab={selectedTab}
      dispatch={dispatch}
      tabs={{
        Medien: buildMediaTab(useMediaQuery()),
        Werkzeuge: buildToolsTab(useToolsQuery()),
      }}
      expand={() => showFilter()}
    />
  )

  function buildMediaTab(data) {
    return (
      <>
        {buildFilterTab(
          classes,
          mediaFilterSettings,
          mediaFilter,
          (f) => dispatch(addMedia(f)),
          mediaTerm,
          (term) => dispatch(termMedia(term))
        )}
        <TileGrid
          selectedData={mediaFilter}
          data={data}
          filterSettings={mediaFilterSettings}
          chipKey="mediatype"
          searchTerm={mediaTerm}
          message="Oops... leider konnten wir kein passendes Medium für dich finden!"
        />
      </>
    )
  }

  function buildToolsTab(data) {
    return (
      <>
        {buildFilterTab(
          classes,
          toolsFilterSettings,
          toolsFilter,
          (f) => dispatch(addTools(f)),
          toolsTerm,
          (term) => dispatch(termTools(term))
        )}
        <TileGrid
          selectedData={toolsFilter}
          data={data}
          filterSettings={toolsFilterSettings}
          chipKey="visualization"
          searchTerm={toolsTerm}
          message="Oops... leider konnten wir kein passendes Werkzeug für dich finden!"
        />
      </>
    )
  }

  function buildFilterTab(
    classes,
    filterSettings,
    selectedData,
    setFilter,
    searchTerm,
    setSearchTerm
  ) {
    return (
      <Box className={classes.root} marginBottom="1em">
        <Collapse in={expandFilter}>
          {buildFilterBox(
            classes,
            filterSettings,
            selectedData,
            setFilter,
            searchTerm,
            setSearchTerm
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
    classes,
    filterSettings,
    selectedData,
    setFilter,
    searchTerm,
    setSearchTerm
  ) {
    return (
      <Box padding="1em 1em 1em 1em">
        <Box padding="1em 0 1.5em 0">
          <Grid container justify="space-between" alignItems="flex-start">
            <Grid container xs={6} justify="flex-start">
              <Search value={searchTerm} onChange={setSearchTerm} />
            </Grid>
            <Grid container xs={6} justify="flex-end">
              <Button
                disabled={selectedData.length <= 0 && searchTerm === ''}
                onClick={() => resetFilter(setFilter, setSearchTerm)}
              >
                <ClearOutlinedIcon style={{ marginRight: '10px' }} /> Filter
                löschen
              </Button>
            </Grid>
          </Grid>
        </Box>
        <Grid container mx="auto" spacing={3}>
          {getFilterColumns(
            filterSettings,
            selectedData,
            (identifier) => {
              const filterCopy = [...selectedData]
              filterCopy.push(identifier)
              setFilter(filterCopy)
            },
            (name) => {
              setFilter(selectedData.filter((fil) => fil.name !== name))
            }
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

  function resetFilter(setFilter, setSearchTerm) {
    setFilter([])
    setSearchTerm('')
  }

  function getFilterColumns(filterSettings, selectedData, add, remove) {
    const columns = []
    filterSettings.edges.forEach(({ node }) =>
      columns.push(
        <Grid item xs={12} sm={6} md={4} lg={3} key={node.title}>
          <Column
            category={node}
            add={add}
            remove={remove}
            selected={selectedData}
          />
        </Grid>
      )
    )
    return columns
  }
}

export default Filter
