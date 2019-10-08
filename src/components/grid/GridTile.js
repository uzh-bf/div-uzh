import React from "react"
//import { Link } from "gatsby"
import { Chip, Card, Typography } from '@material-ui/core';
import { cleanupURL } from "../../lib/urlCleaner"

//TODO replace with material UI Card
//TODO fill Chip with proper data
//TODO use Link for internal links
//data.link
function GridTile (props) {
  const data = props.data
  var link = "./" + cleanupURL(data.name);
  return (
    <a href={ link } target="_blank" rel="noopener noreferrer" style={{textDecoration:"none"}}>
      <Card style={{ background:props.color}}>
        <Typography variant="h2" color="primary">{ data.name }</Typography>
        <Chip label="gratis" variant="outlined" color="primary"/>
      </Card>
    </a>

  )
}

export default GridTile