import "../styles/fonts.css"

import React from "react"

import PageHeader from "./header/PageHeader"
import PageFooter from "./footer/PageFooter"
import { ThemeProvider } from "@material-ui/styles"
import { createMuiTheme } from "@material-ui/core/styles"
import { Box } from "@material-ui/core/"

const theme = createMuiTheme({
  useNextVariants: true,
  backgroundColor: "#f3e4e5",
  palette: {
    primary: {
      main: "#ffffff",
    },
    secondary: {
      main: "#87103f",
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

function DefaultLayout({children, background, tag}) {
  return (
    <ThemeProvider theme={theme}>
      <Box style={{ display: "flex", flexDirection: "column", minHeight: "100%", width: "1" }}>
        <Box margin='auto' width={{ xs: "95%", md: "80%", sm: "80%", lg: "1280px" }}>
          <PageHeader tag={tag} title="Digitale Visualisierung" text="Tools und Medien für die Lehre"/>
        </Box>
        <Box style={{ background: background, width: "1", flexGrow: "1" }}>
          <Box className="app-wrapper" margin='auto' width={{ xs: "95%", md: "80%", sm: "80%", lg: "1280px" }}
               marginTop="20px" marginBottom="20px">
            {children}
          </Box>
        </Box>
        <Box style={{ background: "white", width: "1" }}>
          <Box margin='auto' width={{ xs: "95%", md: "80%", sm: "80%", lg: "1280px" }}>
            <PageFooter/>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

export default DefaultLayout
