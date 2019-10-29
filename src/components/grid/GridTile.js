import React from "react"
import { useTranslation } from "react-i18next"
//import { Link } from "gatsby"
import { Card, Typography, CardContent, CardActionArea } from '@material-ui/core';
import { cleanupURL } from "../../lib/urlCleaner"
import { makeStyles } from '@material-ui/core/styles';

const useStyles = makeStyles({
  root: {
    height: "13em"
  }
});

//TODO use Link for internal links
function GridTile (props) {
  const { t } = useTranslation()
  const classes = useStyles();
  const data = props.data
  var link = "./" + cleanupURL(data.name);
  return (
    <a href={ link } target="_blank" rel="noopener noreferrer" style={{ textDecoration:"none" }}>
      <Card style={{ background:props.color}}>
        <CardActionArea className={classes.root}>
          <CardContent>
            <Typography variant="h2" color="primary">{ data.name }</Typography>
            <br/>
            <Typography variant="subtitle2" color="primary">{ t(data.descshort) }</Typography>
          </CardContent>
        </CardActionArea>
      </Card>
    </a>
  )
}

export default GridTile