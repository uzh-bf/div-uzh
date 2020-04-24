import React from "react"
import Grid from "@material-ui/core/Grid"
import Box from "@material-ui/core/Box"
import CardActionArea from "@material-ui/core/CardActionArea"

const colors = ["#FF6900", "#FCB900", "#7BDCB5", "#00D084", "#8ED1FC", "#0693E3", "#ABB8C3", "#EB144C", "#F78DA7", "#9900EF"]

const IconColor = (props) => {
  return (
    <Grid container>
      {colors.map(color => (
        <Grid item xs={3} sm={3} md={3} lg={3}>
          <CardActionArea onClick={() => props.setColor(color)}
                          style={{ borderRadius: 0, width: "100%", paddingTop: "100%", position: "relative" }}>
            <Box bgcolor={color} style={{ position: "absolute", top: 0, left: 0, bottom: 0, right: 0 }}/>
          </CardActionArea>
        </Grid>
      ))}
    </Grid>
  )
}

export default IconColor