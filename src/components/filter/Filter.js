import React, { useState } from "react"
import { makeStyles } from "@material-ui/core/styles"
import { useMediaFilterQuery } from "../../hooks/MediaFilterHook"
import { useToolsFilterQuery } from "../../hooks/ToolsFilterHook"
import { useToolsQuery } from "../../hooks/ToolsHook"
import { useMediaQuery } from "../../hooks/MediaHook"

import { AppBar, Box, Grid, Tab, Tabs } from "@material-ui/core"
import Column from "./FilterColumn"
import TileGrid from "../grid/Grid"
import TabPanel from "./TabPanel"

const useStyles = makeStyles(theme => ({
  root: {
    flexGrow: 1,
    backgroundColor: "white",
  },
}));

function Filter () {
  const [mediaFilter, setMediaFilter] = useState([])
  const [toolsFilter, setToolsFilter] = useState([])
  const [value, setValue] = useState(0)
  const classes = useStyles()

  var mediaFilterSettings = useMediaFilterQuery()
  var toolsFilterSettings = useToolsFilterQuery()
  return (
    <>
      <AppBar position="static">
        <Tabs value={value} variant="fullWidth" onChange={(e, nV) => {
          setValue(nV)
        }} textColor="secondary">
          <Tab label={"Medien"} id="simple-tab-0" aria-controls="simple-tabpanel-0"/>
          <Tab label={"Werkzeuge"} id="simple-tab-1" aria-controls="simple-tabpanel-1"/>
        </Tabs>
      </AppBar>
      <TabPanel value={value} index={0}>
        {buildFilterBox(classes, mediaFilterSettings, mediaFilter, (f) => setMediaFilter(f))}
        <TileGrid filter={mediaFilter} data={useMediaQuery()} filterSettings={mediaFilterSettings} chipKey="mediatype"/>
      </TabPanel>
      <TabPanel value={value} index={1}>
        {buildFilterBox(classes, toolsFilterSettings, toolsFilter, (f) => setToolsFilter(f))}
        <TileGrid filter={toolsFilter} data={useToolsQuery()} filterSettings={toolsFilterSettings}
                  chipKey="visualization"/>
      </TabPanel>
    </>
  )
}

function buildFilterBox(classes, data, filter, setFilter) {
  return (
    <Box className={classes.root} padding="1em" marginBottom="1em">
      <Grid container justifyAlignment="flex-start" mx="auto">
        {
          getFilterColumns(
            data, 
            text => {
              let filterCopy = [...filter];
              filterCopy.push(text)
              setFilter(filterCopy)
            },
            text => {setFilter(filter.filter(fil => fil !== text))}
          )
        }
      </Grid>
    </Box>
  )
}

function getFilterColumns(data, add, remove) {
  const columns = [];
  data.edges.forEach(({node}) => 
    columns.push(<Grid item xs="12" md="4" sm="4"  lg="3">
                    <Column key={ node.title } title={ node.title } items={ node.items } add={ add } remove={ remove }/>
                  </Grid>)
  );
  return columns; 
}

export default Filter;