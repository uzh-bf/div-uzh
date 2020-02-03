import React from "react"
import * as JsSearch from "js-search"
import { Box, Grid, Typography } from "@material-ui/core"

import GridTile from "./GridTile"

function TileGrid (props) {
  let result = findData(props.filter, props.data, props.filterSettings)
  if (result.length > 0) {
    return (
      <Grid container justifyAlignment="flex-start" mx="auto">
        {
          result.map((node) => (
              <Grid item xs="12" sm="6" md="4" lg="3">
                <GridTile key={node.name} data={node} chips={node[props.chipKey]}/>
              </Grid>
            )
          )
        }
      </Grid>
    )
  } else {
    return (
      <Box textAlign="center">
        <Typography variant="subtitle1">{props.message}</Typography>
      </Box>
    )
  } 
}

function findData(filter, data, filterSettings) {
  let result = data.edges.map(({ node }) => node)
  if (filter.length > 0) {
    const postIndex = new JsSearch.Search("name")
    filterSettings.edges.forEach(({ node }) => postIndex.addIndex([node.ref]))
    postIndex.addDocuments(result)

    result = postIndex.search(filter.join("&"))
  }
  return result.sort(function(a, b) {
    if (a.name.toLowerCase() < b.name.toLowerCase()) return -1
    if (a.name.toLowerCase() > b.name.toLowerCase()) return 1
    return 0
  })
}

export default TileGrid;