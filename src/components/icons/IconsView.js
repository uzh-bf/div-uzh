import React from "react"
import ContentRow from "../content/ContentRow"
import Grid from "@material-ui/core/Grid"
import { IconTile } from "./IconDialog"
import { getBundle } from "./collection/iconBundler"

const IconsGrid = (props) => {
  let icons = getBundle()
  return (
    <Grid container>
      {icons.map(icon => (<Grid item xs={12} sm={6} md={4} lg={3}><IconTile icon={icon}/></Grid>))}
    </Grid>
  )
}

const IconsView = (props) => {
  return (<ContentRow key={"Grid"} desc={""}
                      content={<IconsGrid/>}/>)
}

export default IconsView