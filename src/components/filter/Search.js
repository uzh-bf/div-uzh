import React from "react"

import IconButton from "@material-ui/core/IconButton"
import InputAdornment from "@material-ui/core/InputAdornment"
import SearchIcon from "@material-ui/icons/Search"
import ClearOutlinedIcon from "@material-ui/icons/ClearOutlined"
import TextField from "@material-ui/core/TextField"
import Grid from "@material-ui/core/Grid"
import Box from "@material-ui/core/Box"


export default function Search(props) {

  const handleClickClear = () => {
    props.onChange("")
  }

  const checkVisibility = () => {
    return props.value ? "visible" : "hidden"
  }

  return (
    <Box>
      <Grid container spacing={1} alignItems="flex-end" justify={"flex-end"}>
        <Grid item>
          <SearchIcon/>
        </Grid>
        <Grid item>
          <TextField
            id="search"
            label="Suche"
            size="small"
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

