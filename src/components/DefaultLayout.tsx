import { Box, NoSsr } from '@material-ui/core'
import { createTheme } from '@material-ui/core/styles'
import { ThemeProvider } from '@material-ui/styles'
import React, { useEffect, useState } from 'react'
import ButtonBar from './footer/ButtonBar'
import PageFooter from './footer/PageFooter'
import PageHeader from './header/PageHeader'

export const theme = createTheme({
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

interface DefaultLayoutProps {
  children: any
  background: string
  tag: string
  tagEN: string
  language: string
}
const DefaultLayout = ({
  children,
  background,
  tag,
  tagEN,
  language,
}: DefaultLayoutProps) => {
  let langTag: string
  if (language === 'en') {
    langTag = tagEN
  } else {
    langTag = tag
  }

  const [linkDE, setLinkDE] = useState('/de')
  const [linkEN, setLinkEN] = useState('/en')
  const regexDE = new RegExp('/de', 'g')
  const regexEN = new RegExp('/en', 'g')

  useEffect(() => {
    const currentPath = window.location.pathname
    let currentSite = ''

    if (currentPath.match(regexDE) !== null) {
      //@ts-ignore
      currentSite = currentPath.replace(currentPath.match(regexDE)[0], '')
    } else if (currentPath.match(regexEN) !== null) {
      //@ts-ignore
      currentSite = currentPath.replace(currentPath.match(regexEN)[0], '')
    }
    // slash for index page cannot be read from current url
    if (currentSite === '') {
      currentSite = '/'
    }
    setLinkDE('/de' + currentSite)
    setLinkEN('/en' + currentSite)
  })

  return (
    <NoSsr>
      <ThemeProvider theme={theme}>
        <Box flexDirection="column" display="flex" height="100%">
          <Box
            margin="auto"
            width={{ xs: '95%', md: '80%', sm: '80%', lg: '1260px' }}
          >
            <PageHeader
              tag={langTag}
              language={language}
              linkDE={linkDE}
              linkEN={linkEN}
              regexDE={regexDE}
              regexEN={regexEN}
            />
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
              <PageFooter language={language} />
            </Box>
          </Box>
        </Box>
        <ButtonBar language={language} />
      </ThemeProvider>
    </NoSsr>
  )
}

export default DefaultLayout
