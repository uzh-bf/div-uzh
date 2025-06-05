import { Box, NoSsr } from '@mui/material'
import React, { useEffect, useState } from 'react'
import ButtonBar from './footer/ButtonBar'
import PageFooter from './footer/PageFooter'
import PageHeader from './header/PageHeader'

function DefaultLayout({
  children,
  background,
  title,
  messages,
  locale,
  onClick,
}: {
  children: React.ReactNode
  background: string
  title: string
  messages: Record<string, any>
  locale: string
  onClick?: () => void
}) {
  const [link, setLink] = useState('/')

  useEffect(() => {
    const regex = new RegExp(`/${locale}`, 'g')
    const currentPath = window.location.pathname
    const currentSite =
      currentPath.match(regex) !== null
        ? currentPath.replace(currentPath.match(regex)![0], '')
        : '/'

    setLink(currentSite)
  }, [locale])

  return (
    <NoSsr>
      <Box
        flexDirection="column"
        display="flex"
        height="100%"
        onClick={onClick}
      >
        <Box
          margin="auto"
          width={{ xs: '95%', md: '80%', sm: '80%', lg: '1260px' }}
        >
          <PageHeader
            tag={title}
            link={link}
            messages={messages}
            locale={locale}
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
            <PageFooter messages={messages} locale={locale} />
          </Box>
        </Box>
      </Box>
      <ButtonBar messages={messages} />
    </NoSsr>
  )
}

export default DefaultLayout
