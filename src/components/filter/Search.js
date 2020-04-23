import React from "react"

import IconButton from "@material-ui/core/IconButton"
import InputAdornment from "@material-ui/core/InputAdornment"
import SearchIcon from "@material-ui/icons/Search"
import ClearOutlinedIcon from "@material-ui/icons/ClearOutlined"
import TextField from "@material-ui/core/TextField"
import Grid from "@material-ui/core/Grid"
import Box from "@material-ui/core/Box"
import { useMobileSizeCheck } from "../../hooks/MobileSizeHook"


export default function Search(props) {
  let isMobile = useMobileSizeCheck()

  const handleClickClear = () => {
    props.onChange("")
  }

  const checkVisibility = () => {
    return props.value ? "visible" : "hidden"
  }

  const checkJustifyContent = () => {
    return isMobile ? "flex-start" : "flex-end"
  }

  return (
    <Box marginBottom={"10px"}>
      <Grid container spacing={1} alignItems="flex-end" justify={checkJustifyContent()}>
        <Grid item>
          <SearchIcon/>
        </Grid>
        <Grid item>
          <TextField
            id="search"
            label="SUCHE"
            size="small"
            style={{ width: "150px" }}
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton onClick={handleClickClear} style={{ visibility: checkVisibility() }}>
                    <ClearOutlinedIcon/>
                  </IconButton>
                </InputAdornment>
              ),
              disableUnderline: true,
            }}
            value={props.value}
            onChange={e => props.onChange(e.target.value)}
          />
        </Grid>
      </Grid>
    </Box>
  )
}

