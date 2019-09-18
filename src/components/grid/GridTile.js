import React from "react"
import styled from "styled-components"

const Tile = styled.div`
  padding: 1em;
  background-color: palevioletred;
`;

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

export default GridTile