import React from "react"
import { useTranslation } from "react-i18next"
//import { Link } from "gatsby"
import { Box, Typography, CardContent, CardActionArea } from '@material-ui/core';
import { cleanupURL } from "../../lib/urlCleaner"
import { pickColor } from "../../lib/colorPicker"

//TODO use Link for internal links
function GridTile (props) {
  const { t } = useTranslation()
  const data = props.data
  var link = "./" + cleanupURL(data.name);
  return (
    <a href={ link } style={{ textDecoration:"none" }}>
      <Box style={{ background:pickColor(data.name), width:"100%", paddingTop:"100%", position:"relative" }}>
        <CardActionArea style={{ position:"absolute", top:0, left:0, bottom:0, right:0 }}>
          <CardContent>
            <Typography variant="h2" color="primary">{ data.name }</Typography>
            <br/>
            <Typography variant="subtitle2" color="primary">{ t(data.descshort) }</Typography>
          </CardContent>
        </CardActionArea>
      </Box>
    </a>
  )
}

export default GridTile