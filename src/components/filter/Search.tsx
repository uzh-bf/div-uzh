import SearchIcon from '@mui/icons-material/Search'
import { InputAdornment, TextField } from '@mui/material'

function Search({
  value,
  onChange,
  placeholder,
}: {
  value: string
  onChange: (term: string) => void
  placeholder: string
}) {
  return (
    <TextField
      id="search"
      placeholder={placeholder}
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
