import React, { Component } from "react"
import styled from "styled-components"

const Tile = styled.div`
    margin: 0.5em;
    padding: 1em;
    width: 20%;
    background-color: palevioletred;
`;

class GridTile extends Component {
    render() {
        return (
            <Tile>
                <h2>{this.props.title}</h2>
                <a href= {"https://" + this.props.link} target="_blank" rel="noopener noreferrer">CLICK</a>
                <br/>
                <p>{this.props.category}</p>
                <p>{this.props.cost}</p>
            </Tile>
        )
    }
}
export default GridTile;