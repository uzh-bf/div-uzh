import React from "react"
import { graphql, useStaticQuery } from "gatsby"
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

function Grid () {
  const data = useStaticQuery(graphql`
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
  return (
    <TileWrapper>
      {data.edges.map(({ node }, i) => (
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
      <a href= { props.link } target="_blank" rel="noopener noreferrer">CLICK</a>
      <br/>
      <p>{ data.category }</p>
      <p>{ props.pricing }</p>
    </Tile>
  )
}

export default Grid;