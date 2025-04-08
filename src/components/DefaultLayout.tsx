import { Box, NoSsr } from '@material-ui/core'
import { ThemeProvider } from '@material-ui/styles'
import React, { useEffect, useState } from 'react'
import useTheme from '../lib/useTheme'
import ButtonBar from './footer/ButtonBar'
import PageFooter from './footer/PageFooter'
import PageHeader from './header/PageHeader'

function DefaultLayout({
  children,
  background,
  tag,
  tagEN,
  language,
}: {
  children: React.ReactNode
  background: string
  tag: string
  tagEN: string
  language: string
}) {
  const theme = useTheme()
  const langTag = language === 'de' ? tag : tagEN
  const [linkDE, setLinkDE] = useState('/de')
  const [linkEN, setLinkEN] = useState('/en')

  useEffect(() => {
    const regexDE = new RegExp('/de', 'g')
    const regexEN = new RegExp('/en', 'g')
    const currentPath = window.location.pathname
    let currentSite = ''

    if (currentPath.match(regexDE) !== null) {
      // @ts-ignore
      currentSite = currentPath.replace(currentPath.match(regexDE)[0], '')
    } else if (currentPath.match(regexEN) !== null) {
      // @ts-ignore
      currentSite = currentPath.replace(currentPath.match(regexEN)[0], '')
    }

    // slash for index page cannot be read from current url
    if (currentSite === '') {
      currentSite = '/'
    }
    setLinkDE(`/de${currentSite}`)
    setLinkEN(`/en${currentSite}`)
  }, [])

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
            />
          </Box>
          <Box style={{ background }} flexGrow="1" marginTop="60px">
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
