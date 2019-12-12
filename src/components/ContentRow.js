import React from "react"
import { Grid, Box } from "@material-ui/core";

function ContentRow(props) {
  return (
    <Grid container justifyAlignment="center" mx="auto" spacing="3">
          <Grid item xs="12" sm="12" md="3" lg="3">
            <Box align={ checkAlign() }>
              {props.desc}
            </Box>
          </Grid>
          <Grid item xs="12" sm="12" md="9" lg="9">
              {props.content}
          </Grid>
        </Grid>
  )
}

function checkAlign() {
  return "right"
}
export default ContentRow