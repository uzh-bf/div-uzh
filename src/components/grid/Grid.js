import React from "react"
import { searchByFilter, searchByTerm } from "../../lib/itemSearch"

import { Box, Grid, Typography } from "@material-ui/core"
import GridTile from "./GridTile"

function TileGrid(props) {
  let result = searchByFilter(props.selectedData, props.data, props.filterSettings)
  if (props.searchTerm) {
    result = searchByTerm(result, props.searchTerm)
  }
  result = result.sort(function(a, b) {
    if (a.name.toLowerCase() < b.name.toLowerCase()) return -1
    if (a.name.toLowerCase() > b.name.toLowerCase()) return 1
    return 0
  })

  if (result.length > 0) {
    return (
      <Grid container mx="auto">
        {
          result.map((node) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={node.name}>
                <GridTile key={node.name} data={node} chips={node[props.chipKey]}/>
              </Grid>
            ),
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

export default TileGrid