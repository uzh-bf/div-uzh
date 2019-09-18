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
    postIndex.addIndex(['visualization'])
    postIndex.addIndex(['output'])
    postIndex.addDocuments(result)
    
    result = postIndex.search(filter.join('&'))
  }

  return (
    <TileWrapper>
      {result.map((node, i) => (
      <GridTile key={ node.name } data={ node }/>
              )
          )
      }
    </TileWrapper>
  )
}

export default Grid;