import React from "react"
import { Link } from "gatsby"
import { Box, CardActionArea, CardContent, Typography } from "@material-ui/core"
import { cleanupURL } from "../../lib/urlCleaner"
import { pickColor } from "../../lib/colorPicker"

function GridTile (props) {
  let data = props.data
  let link = "/" + cleanupURL(data.name)
  return (
    <Link to={link} style={{ textDecoration: "none" }}>
      <Box style={{ background: pickColor(data.name), width: "100%", paddingTop: "100%", position: "relative" }}>
        <CardActionArea style={{ position: "absolute", top: 0, left: 0, bottom: 0, right: 0 }}>
          <CardContent>
            <Typography variant="h2" color="primary">{data.name}</Typography>
            <br/>
            <Typography variant="subtitle2" color="primary">{data.descshort}</Typography>
          </CardContent>
        </CardActionArea>
      </Box>
    </Link>
  )
}

export default GridTile