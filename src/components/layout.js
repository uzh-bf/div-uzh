import "../styles/fonts.css";

import React from 'react';
import PageHeader from "./header/PageHeader";
import PageFooter from "./footer/PageFooter";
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
    fontFamily: '"IBM Plex Sans", "Bitter", sans-serif',
    h1: {
      fontFamily: '"Bitter", sans-serif',
      fontSize: "3em",
      fontWeight: "fontWeightBold"
    },
    h2: {
      fontFamily: '"Bitter", sans-serif',
      fontSize: "2em"
    },
    h5: {
      fontFamily: '"Bitter", sans-serif',
      fontSize: "1em",
      paddingLeft: "0.35em"
    },
    subtitle1: {
      fontSize: "1em",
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
        backgroundColor: "white",
      },
    },
    MuiCheckbox: {
      root: {
        padding: "0.1em",
      }
    }
  },
});

function Layout({children, background}) {
  return (
    <ThemeProvider theme={theme}>
      <Box margin='auto' marginTop='20px' width={{ xs:'95%', md:'80%', sm:'80%', lg:'1280px' }}>
        <PageHeader tag="toolbox" title="title" text="subtitle"/> 
      </Box>
      <Box width="1" style={{background:background}}>
        <Box className="app-wrapper" margin='auto' width={{ xs:'95%', md:'80%', sm:'80%', lg:'1280px' }}>
          {children}
        </Box>
      </Box>
      <br/>
      <Box width="1" style={{background:"white"}}>
        <Box margin='auto' marginTop='20px' width={{ xs:'95%', md:'80%', sm:'80%', lg:'1280px' }}>
          <PageFooter/>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default Layout
