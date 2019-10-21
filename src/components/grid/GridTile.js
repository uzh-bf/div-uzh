import React from "react"
//import { Link } from "gatsby"
import { Chip, Card, Typography, CardContent, CardActionArea } from '@material-ui/core';
import { cleanupURL } from "../../lib/urlCleaner"

//TODO fill Chip with proper data
//TODO use Link for internal links
function GridTile (props) {
  const data = props.data
  var link = "./" + cleanupURL(data.name);
  return (
    <a href={ link } target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none" }}>
      <Card style={{ background:props.color}}>
        <CardActionArea>
          <CardContent>
            <Typography variant="h2" color="primary">{ data.name }</Typography>
            <br/>
            <Chip label="gratis" variant="outlined" color="primary" position="absoulte" right="0" left="0"/>
          </CardContent>
        </CardActionArea>
      </Card>
    </a>
  )
}

export default GridTile