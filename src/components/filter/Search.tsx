import SearchIcon from '@mui/icons-material/Search'
import InputAdornment from '@mui/material/InputAdornment'
import TextField from '@mui/material/TextField'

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
      sx={{
        '& .MuiOutlinedInput-root.Mui-focused .MuiOutlinedInput-notchedOutline':
          {
            borderColor: 'black',
          },
        '& .MuiInputLabel-root.Mui-focused': {
          color: 'black',
        },
      }}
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
