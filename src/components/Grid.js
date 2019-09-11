import React, { Component } from "react"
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

class Grid extends Component {
  render() {
    const tools = this.props.data.edges
    return (
      <TileWrapper>
        {tools.map((row, i) => (
        <GridTile key={row.node.key} title={row.node.name} link={row.node.link}/>
                )
            )
        }
      </TileWrapper>
    )
  }
}

// TODO translation?
class GridTile extends Component {
  render() {
    return (
      <Tile>
        <h2>{this.props.title}</h2>
        <a href= {this.props.link} target="_blank" rel="noopener noreferrer">CLICK</a>
        <br/>
        <p>{this.props.category}</p>
        <p>{this.props.cost}</p>
      </Tile>
    )
  }
}

export default Grid;