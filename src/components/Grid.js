import React from "react"
import { graphql, useStaticQuery } from "gatsby"
import * as JsSearch from "js-search"
import styled from "styled-components"

const Tile = styled.div`
  padding: 1em;
  background-color: palevioletred;
`;

const TileWrapper = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  grid-gap: 1rem;
`;

function Grid (props) {
  var data = useStaticQuery(graphql`
    query ToolsQuery{
      allToolsJson {
        edges {
          node {
            name
            visualization
            output
            interaktiv
            pricing
            link
          }
        }
      }
    }  
  `).allToolsJson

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

function GridTile (props) {
  const data = props.data
  return (
    <Tile>
      <h2>{ data.name }</h2>
      <a href= { data.link } target="_blank" rel="noopener noreferrer">CLICK</a>
      <br/>
      <p>{ data.output }</p>
    </Tile>
  )
}

export default Grid;