import React from "react"
//import { Link } from "gatsby"
import styled from "styled-components"
import { cleanupURL } from "../../lib/urlCleaner"

const Tile = styled.div`
  height: 12em;
  padding: 0.5em;
  color: white;
  background-color: #F6A7BA;
  position: relative;
`;

const CostTag = styled.button`
  pointer-events: none;
  margin: 1em 1em 1em 0; 
  padding: 0.5em;
  border: 1px solid white;
  border-radius: 3px;
  background: transparent;
  color: white;
  right: 0;
  bottom: 0;
  position: absolute;
`;

const Link = styled.a`
  text-decoration: none;

  :hover {
    text-decoration: underline;
    text-decoration-color: white;
  }
`;

//TODO use Link for internal links
//data.link
function GridTile (props) {
  const data = props.data
  var link = "./" + cleanupURL(data.name);
  return (
    <Link href={ link } target="_blank" rel="noopener noreferrer">
      <Tile style={{ background: props.color }}>
        <h2>{ data.name }</h2>
        <CostTag>gratis</CostTag>
      </Tile>
    </Link>
  )
}

export default GridTile