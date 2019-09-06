import React, { Component } from "react"
import styled from "styled-components"

import GridTile from "./GridTile";

const TileWrapper = styled.section`
  display: flex;
  justify-content: flex-start;
`;

class Grid extends Component {
    render() {
        return (
            <TileWrapper>
                <GridTile title="A" subtitle="a" category="Schriften" cost="gratis"/>
                <GridTile title="B" subtitle="b" category="Tools" cost="kostenpflichtig"/>
                <GridTile title="C" subtitle="c" category="Tools" cost="gratis"/>
                <GridTile title="D" subtitle="d" category="Schriften" cost="gratis"/>
            </TileWrapper>
        )
    }
}
export default Grid;