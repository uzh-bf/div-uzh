//import IconButton from "@material-ui/core/IconButton"
import InputAdornment from '@material-ui/core/InputAdornment'
//import ClearOutlinedIcon from "@material-ui/icons/ClearOutlined"
import TextField from '@material-ui/core/TextField'
import SearchIcon from '@material-ui/icons/Search'
import React from 'react'

interface SearchProps {
  value: string
  onChange: any
  language: string
}
const Search = ({ value, onChange, language }: SearchProps) => {
  let placeholderText = ''
  if (language === 'en') {
    placeholderText = 'SEARCH'
  } else {
    placeholderText = 'SUCHE'
  }

  return (
    <TextField
      id="search"
      placeholder={placeholderText}
      style={{ width: '12em' }}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      variant={'outlined'}
      size={'small'}
      InputProps={{
        startAdornment: (
          <InputAdornment position={'start'}>
            <SearchIcon />
          </InputAdornment>
        ),
      }}
    />
  )
}

export default Search
