import "../styles/fonts.css"

import React from 'react';
import { ThemeProvider } from '@material-ui/styles';
import { createMuiTheme } from '@material-ui/core/styles';

import Box from '@material-ui/core/Box';

const theme = createMuiTheme({
  useNextVariants: true,
  backgroundColor: "#f3e4e5",
  palette: {
    primary: {
      main: "#ffffff"
    },
    secondary: {
      main: "#87103f"
    }
  },
  typography: {
    fontFamily: '"Bitter", "IBM Plex Sans", sans-serif',
    h1: {
      fontSize: "3em"
    },
    h2: {
      fontSize: "2em"
    },
    h5: {
      fontSize: "1em",
      paddingLeft: "0.35em"
    },
    subtitle1: {
      fontFamily: '"IBM Plex Sans", "Bitter", sans-serif',
      fontSize: "1em"
    },
    subtitle2: {
      overflowWrap: "break-word"
    },
    caption: {
      fontSize: "0.9em",
    },
    body1: {
      fontSize: "0.9em",
    }
  },
  overrides: {
    MuiTabs: {
      root: {
        backgroundColor: "#f3e4e5"
      },
    },
    MuiCheckbox: {
      root: {
        padding: "0.1em",
      }
    },
    MuiCardContent: {
      root: {
        height: "11em"
      }
    }
  },
});

function Layout({children}) {
  return (
    <ThemeProvider theme={theme}>
      <Box className="app-wrapper" margin='auto' width={{ xs:'95%', md:'80%', sm:'80%', lg:'70em' }}>
        {children}
      </Box>
    </ThemeProvider>
  );
}

export default Layout
