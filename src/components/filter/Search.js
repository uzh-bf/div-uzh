import React from "react"

import IconButton from "@material-ui/core/IconButton"
import Input from "@material-ui/core/Input"
import InputAdornment from "@material-ui/core/InputAdornment"
import SearchIcon from "@material-ui/icons/Search"
import ClearOutlinedIcon from "@material-ui/icons/ClearOutlined"


export default function Search(props) {

  const handleClickClear = () => {
    props.onChange("")
  }

  return (
    <Input
      id="search"
      startAdornment={
        <InputAdornment position="start">
          <SearchIcon/>
        </InputAdornment>
      }
      endAdornment={
        <InputAdornment position="end">
          <IconButton onClick={handleClickClear}>
            <ClearOutlinedIcon/>
          </IconButton>
        </InputAdornment>}
      value={props.value}
      onChange={e => props.onChange(e.target.value)}
    />
  )
}

