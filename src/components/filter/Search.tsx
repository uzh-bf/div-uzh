import InputAdornment from '@material-ui/core/InputAdornment'
import TextField from '@material-ui/core/TextField'
import SearchIcon from '@material-ui/icons/Search'
import React from 'react'

function Search({
  value,
  onChange,
  language,
}: {
  value: string
  onChange: (term: string) => void
  language: string
}) {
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
      variant="outlined"
      size="small"
      InputProps={{
        startAdornment: (
          <InputAdornment position="start">
            <SearchIcon />
          </InputAdornment>
        ),
      }}
    />
  )
}

export default Search
