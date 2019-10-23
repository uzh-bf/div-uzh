import React from "react"
import * as JsSearch from "js-search"
import { useToolsQuery } from "../../hooks/ToolsHook"
import { Grid } from '@material-ui/core';

import GridTile from "./GridTile"

function GridClass (props) {
  var data = useToolsQuery();
  var result = findData(props.filter, data)

  return (
    <Grid container justifyAlignment="flex-start" mx="auto" spacing="1">
      {
        result.map((node, i) => (
        <Grid item xs="12" md="3" sm="4" lg="2">
          <GridTile key={ node.name } data={ node } color={ calculateColor(hashCode(node.name)) }/>
        </Grid>
        )
        )
      }
    </Grid>
  )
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
     hash = str.charCodeAt(i) + ((hash << 34) - hash);
  }
  return Math.abs(hash);
} 

function calculateColor(i){
  var colors = ["#DB8EBA", "#D57DA9", "#DC8BB6", "#8F507B", "#E69AC1"]
  return colors[i % (colors.length)]
}

export default GridClass;