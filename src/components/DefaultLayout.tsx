import { Box, NoSsr } from '@mui/material'
import React, { useEffect, useState } from 'react'
import { useTranslationContext } from '../lib/TranslationContext'
import ButtonBar from './footer/ButtonBar'
import PageFooter from './footer/PageFooter'
import PageHeader from './header/PageHeader'

function DefaultLayout({
  children,
  background,
  title,
  onClick,
}: {
  children: React.ReactNode
  background: string
  title: string
  onClick?: () => void
}) {
  const [link, setLink] = useState('/')
  const { locale } = useTranslationContext()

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
          <PageHeader tag={title} link={link} />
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
        <Box marginTop="20px" className="bg-white">
          <Box
            margin="auto"
            width={{ xs: '95%', md: '80%', sm: '80%', lg: '1260px' }}
          >
            <PageFooter />
          </Box>
        </Box>
      </Box>
      <ButtonBar />
    </NoSsr>
  )
}

export default DefaultLayout
