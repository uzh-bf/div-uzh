import React, { Component } from "react"
import styled from "styled-components"

import GridTile from "./GridTile";

const TileWrapper = styled.section`
  display: flex;
  justify-content: flex-start;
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