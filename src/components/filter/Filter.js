import React, { useState } from "react"
import { makeStyles } from "@material-ui/core/styles"
import { useMediaFilterQuery } from "../../hooks/MediaFilterHook"
import { useToolsFilterQuery } from "../../hooks/ToolsFilterHook"
import { useToolsQuery } from "../../hooks/ToolsHook"
import { useMediaQuery } from "../../hooks/MediaHook"
import { connect } from "react-redux"

import { Box, Button, Collapse, Grid } from "@material-ui/core"
import Column from "./FilterColumn"
import TileGrid from "../grid/Grid"
import OwnTabs from "./Tabs"

import { addMedia, addTools } from "../../state/app"

const useStyles = makeStyles(() => ({
  root: {
    flexGrow: 1,
    backgroundColor: "white",
  },
}))

function Filter({ mediaFilter, toolsFilter, dispatch }) {
  const [toggleFilter, setFilterToggle] = useState(true)
  const classes = useStyles()

  const mediaFilterSettings = useMediaFilterQuery()
  const toolsFilterSettings = useToolsFilterQuery()

  //Achtung die Namen der Variabeln "Media" und "Werkzeuge" werden direkt im UI verwendet!
  return (
    <OwnTabs tabs={{ Medien: buildMediaTab(useMediaQuery()), Werkzeuge: buildToolsTab(useToolsQuery()) }}/>
  )

  function buildMediaTab(data) {
    return (
      <>
        {buildFilterTab(classes, mediaFilterSettings, mediaFilter, (f) => dispatch(addMedia(f)))}
        <TileGrid filter={mediaFilter} data={data} filterSettings={mediaFilterSettings} chipKey="mediatype"
                  message="Oops... leider konnten wir kein passendes Medium für dich finden"/>
      </>
    )
  }

  function buildToolsTab(data) {
    return (
      <>
        {buildFilterTab(classes, toolsFilterSettings, toolsFilter, (f) => dispatch(addTools(f)))}
        <TileGrid filter={toolsFilter} data={data} filterSettings={toolsFilterSettings} chipKey="visualization"
                  message="Oops... leider konnten wir kein passendes Werkzeug für dich finden"/>
      </>
    )
  }

  function buildFilterTab(classes, data, filter, setFilter) {
    return (
      <Box className={classes.root} marginBottom="1em">
        <Collapse in={toggleFilter}>
          {buildFilterBox(classes, data, filter, setFilter)}
        </Collapse>
        <Button onClick={() => setFilterToggle(!toggleFilter)} style={{
          width: "100%",
          borderRadius: 0,
        }}>{toggleFilter ? "Filter ausklappen" : "Filter einklappen"}</Button>
      </Box>
    )
  }

  function buildFilterBox(classes, data, filter, setFilter) {
    return (
      <Box padding="1em 1em 0em 1em">
        <Grid container justifyAlignment="flex-start" mx="auto" spacing="3">
          {
            getFilterColumns(
              data,
              filter,
              text => {
                let filterCopy = [...filter]
                filterCopy.push(text)
                setFilter(filterCopy)
              },
              text => {
                setFilter(filter.filter(fil => fil !== text))
              },
            )
          }
        </Grid>
        <Box width="100%" align="right">
          <Button onClick={() => setFilter([])}>Filter zurücksetzten</Button>
        </Box>
      </Box>
    )
  }

  function getFilterColumns(data, selectedData, add, remove) {
    const columns = []
    data.edges.forEach(({ node }) =>
      columns.push(<Grid item xs="12" sm="6" md="4" lg="3">
        <Column key={node.title} title={node.title} items={node.items} add={add} remove={remove}
                selected={selectedData}/>
      </Grid>),
    )
    return columns
  }
}


export default connect(state => ({
  mediaFilter: state.app.mediaFilter,
  toolsFilter: state.app.toolsFilter,
}), null)(Filter)