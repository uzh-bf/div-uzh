import { createTheme } from '@mui/material/styles'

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
    components: {
      MuiTabs: {
        styleOverrides: {
          root: {
            backgroundColor: 'white',
          },
        },
      },
      MuiCheckbox: {
        styleOverrides: {
          root: {
            color: 'black',
            paddingTop: '5px',
            paddingBottom: '5px',
          },
        },
      },
      MuiButton: {
        styleOverrides: {
          root: {
            borderRadius: 0,
          },
        },
      },
      MuiMenuItem: {
        styleOverrides: {
          root: {
            fontSize: '1em',
          },
        },
      },
      MuiFormLabel: {
        styleOverrides: {
          root: {
            fontFamily: '"Bitter", sans-serif',
            fontSize: '1em',
            fontWeight: 300,
            paddingBottom: '5px',
          },
        },
      },
      MuiFormControlLabel: {
        styleOverrides: {
          label: {
            fontSize: '0.8em',
            fontWeight: 300,
          },
        },
      },
      MuiOutlinedInput: {
        styleOverrides: {
          root: {
            borderRadius: 0,
          },
        },
      },
    },
  })

  return theme
}

export default useTheme
