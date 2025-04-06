import { createTheme } from '@material-ui/core/styles'

function useTheme() {
  const theme = createTheme({
    palette: {
      primary: {
        main: '#fff',
        contrastText: '#000',
      },
      secondary: {
        main: '#a65a80',
        contrastText: '#fff',
      },
    },
    typography: {
      fontFamily: '"IBM Plex Sans", "Bitter", sans-serif',
      h1: {
        fontFamily: '"Bitter", sans-serif',
        fontSize: '3em',
        fontWeight: 'bold',
      },
      h2: {
        fontFamily: '"Bitter", sans-serif',
        fontSize: '1.85em',
        fontWeight: 'bold',
      },
      subtitle1: {
        fontSize: '1.3em',
      },
      subtitle2: {
        overflowWrap: 'break-word',
      },
      caption: {
        fontSize: '0.8em',
        fontWeight: 300,
      },
      body1: {
        fontSize: '0.9em',
      },
      body2: {
        fontSize: '1.3em',
      },
    },
    overrides: {
      MuiTabs: {
        root: {
          backgroundColor: 'white',
        },
      },
      MuiCheckbox: {
        root: {
          color: 'black',
          paddingTop: '5px',
          paddingBottom: '5px',
        },
      },
      MuiButton: {
        root: {
          borderRadius: 0,
        },
      },
      MuiMenuItem: {
        root: {
          fontSize: '1em',
        },
      },
      MuiFormLabel: {
        root: {
          fontFamily: '"Bitter", sans-serif',
          fontSize: '1em',
          fontWeight: 300,
          paddingBottom: '5px',
        },
      },
      MuiFormControlLabel: {
        label: {
          fontSize: '0.8em',
          fontWeight: 300,
        },
      },
      MuiOutlinedInput: {
        root: {
          borderRadius: 0,
        },
      },
    },
  })

  return theme
}

export default useTheme
