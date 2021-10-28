import React from 'react'
import { Box, NoSsr } from '@material-ui/core'
import { ThemeProvider } from '@material-ui/styles'
import { createMuiTheme } from '@material-ui/core/styles'
import '../styles/fonts.css'

import PageHeader from './header/PageHeader'
import PageFooter from './footer/PageFooter'
import ButtonBar from './footer/ButtonBar'

const theme = createMuiTheme({
  useNextVariants: true,
  backgroundColor: '#f3e4e5',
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
      fontWeight: 'fontWeightBold',
    },
    h2: {
      fontFamily: '"Bitter", sans-serif',
      fontSize: '2.2em',
      fontWeight: 'fontWeightBold',
    },
    subtitle1: {
      fontSize: '1.3em',
    },
    subtitle2: {
      overflowWrap: 'break-word',
    },
    caption: {
      fontSize: '0.8em',
      fontWeight: '300',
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
        fontWeight: '300',
        paddingBottom: '5px',
      },
    },
    MuiFormControlLabel: {
      label: {
        fontSize: '0.8em',
        fontWeight: '300',
      },
    },
    MuiOutlinedInput: {
      root: {
        borderRadius: 0,
      },
    },
  },
})

function DefaultLayout({ children, background, tag }) {
  return (
    <NoSsr>
      <ThemeProvider theme={theme}>
        <Box flexDirection="column" display="flex" height="100%">
          <Box
            margin="auto"
            width={{ xs: '95%', md: '80%', sm: '80%', lg: '1260px' }}
          >
            <PageHeader tag={tag} />
          </Box>
          <Box style={{ background: background }} flexGrow="1" marginTop="60px">
            <Box
              margin="auto"
              width={{ xs: '95%', md: '80%', sm: '80%', lg: '1260px' }}
              marginTop="20px"
              marginBottom="150px"
            >
              {children}
            </Box>
          </Box>
          <Box style={{ background: 'white' }} marginTop="20px">
            <Box
              margin="auto"
              width={{ xs: '95%', md: '80%', sm: '80%', lg: '1260px' }}
            >
              <PageFooter />
            </Box>
          </Box>
        </Box>
        <ButtonBar />
      </ThemeProvider>
    </NoSsr>
  )
}

export default DefaultLayout
