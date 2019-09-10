import React, { Component } from "react"
import styled from "styled-components"

import GridTile from "./GridTile";

const TileWrapper = styled.section`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  grid-gap: 1rem;
`;

class Grid extends Component {
  render() {
    const tools = this.props.data.edges
    return (
      <TileWrapper>
        {tools.map((row, i) => (
        <GridTile key={row.node.key} title={row.node.title} link={row.node.link}/>
                )
            )
        }
      </TileWrapper>
    )
  }
}
export default Grid;