import React from "react"
import { Box, Grid } from "@material-ui/core"
import { useMobileSizeCheck } from "../hooks/MobileSizeHook"
import Hyphenated from "react-hyphen"
import de from "hyphenated-de"

function ContentRow(props) {
  return (
    <Box marginTop="40px">
      <Grid container justifyAlignment="center" mx="auto" spacing="3">
        <Grid item xs="12" sm="12" md="3" lg="3">
          <Box align={useMobileSizeCheck() ? "left" : "right"}>
            {props.desc}
          </Box>
        </Grid>
        <Grid item xs="12" sm="12" md="9" lg="9">
          <Hyphenated language={de}>
            {props.content}
          </Hyphenated>
        </Grid>
      </Grid>
    </Box>
  )
}

export default ContentRow