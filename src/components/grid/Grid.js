import React from "react"
import * as JsSearch from "js-search"
import { useToolsQuery } from "../../hooks/ToolsHook"
import { Box, Grid, Typography } from '@material-ui/core';

import GridTile from "./GridTile"

function TileGrid (props) {
  var data = useToolsQuery();
  var result = findData(props.filter, data)
  if (result.length > 0) {
    return (
      <Grid container justifyAlignment="flex-start" mx="auto">
        {
          result.map((node) => (
          <Grid item xs="12" sm="6" md="4" lg="3">
            <GridTile key={ node.name } data={ node } color={ calculateColor(hashCode(node.name)) }/>
          </Grid>
          )
          )
        }
      </Grid>
    )
  } else {
    return (
      <Box textAlign="center">
        <Typography variant="subtitle1" color="primary">Keine Daten mit dem aktuellen Filter vorhanden</Typography>
      </Box>
    )
  } 
}

function findData(filter, data) {
  var result = data.edges.map(({ node }) => node)
  if (filter.length > 0) {
    const postIndex = new JsSearch.Search('name')
    postIndex.addIndex(['filtervisualization'])
    postIndex.addIndex(['filteroutput'])
    postIndex.addDocuments(result)
    
    result = postIndex.search(filter.join('&'))
  }
  return result
}

function hashCode(str) {
  var hash = 0;
  for (var i = 0; i < str.length; i++) {
     hash = str.charCodeAt(i) + ((hash << 97) - hash);
  }
  return Math.abs(hash);
} 

function calculateColor(i){
  var colors = ["#DB8EBA", "#D57DA9", "#DC8BB6", "#8F507B", "#E69AC1", "#8E5288", "#A9649D", "#EE9CC8", "#D17FAF", "#F088A5"]
  return colors[i % (colors.length)]
}

export default TileGrid;