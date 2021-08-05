import React from 'react'
//import IconButton from "@material-ui/core/IconButton"
import InputAdornment from '@material-ui/core/InputAdornment'
import SearchIcon from '@material-ui/icons/Search'
//import ClearOutlinedIcon from "@material-ui/icons/ClearOutlined"
import TextField from '@material-ui/core/TextField'

export default function Search(props) {
  //  const handleClickClear = () => {
  //    props.onChange("")
  //  }

  //  const checkVisibility = () => {
  //    return props.value ? "visible" : "hidden"
  //  }

  return (
    <TextField
      id="search"
      placeholder={'SUCHE'}
      style={{ width: '12em' }}
      value={props.value}
      onChange={(e) => props.onChange(e.target.value)}
      variant={'outlined'}
      size={'small'}
      InputProps={{
        startAdornment: (
          <InputAdornment position={'start'}>
            <SearchIcon />
          </InputAdornment>
        ),
        //      endAdornment: (
        //        <InputAdornment position="end">
        //          <IconButton onClick={handleClickClear} size={"small"} style={{ visibility: checkVisibility() }}>
        //            <ClearOutlinedIcon/>
        //          </IconButton>
        //        </InputAdornment>
        //      ),
      }}
    />
  )
}
