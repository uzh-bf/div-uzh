import React from "react"
import * as JsSearch from "js-search"
import styled from "styled-components"
import { useToolsQuery } from "../../hooks/ToolsHook"

import GridTile from "./GridTile"

const TileWrapper = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  grid-gap: 1rem;
`;

function Grid (props) {
  var data = useToolsQuery();
  var filter = props.filter
  var result = data.edges.map(({ node }) => node)
  if (filter.length > 0) {
    const postIndex = new JsSearch.Search('name')
    postIndex.addIndex(['filterVisualization'])
    postIndex.addIndex(['filterOutput'])
    postIndex.addDocuments(result)
    
    result = postIndex.search(filter.join('&'))
  }

  return (
    <TileWrapper>
      {result.map((node, i) => (
      <GridTile key={ node.name } data={ node } color={ calculateColor(hashCode(node.name)) }/>
              )
          )
      }
    </TileWrapper>
  )
}

function hashCode(str) { // java String#hashCode
  var hash = 0;
  for (var i = 0; i < str.length; i++) {
     hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  return hash;
} 

function calculateColor(i){
  var colors = ["#DB8EBA", "#D57DA9", "#DC8BB6", "#8F507B", "#E69AC1"]
  return colors[i % colors.length]
}

export default Grid;