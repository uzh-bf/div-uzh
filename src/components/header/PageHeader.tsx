import { Box, Chip, Typography } from '@material-ui/core'
import Link from 'next/link'
import React from 'react'
import { useMobileSizeCheck } from '../../hooks/MobileSizeHook'
import LanguageButtons from './LanguageButtons'
import PageMenu from './Menu'

// Simple Header of the page with a title, subtitle and the language buttons
interface HeaderProps {
  tag: string
  language: string
  linkDE: string
  linkEN: string
  regexDE: RegExp
  regexEN: RegExp
}
const Header = ({
  tag,
  language,
  linkDE,
  linkEN,
  regexDE,
  regexEN,
}: HeaderProps) => {
  let title: string
  let subtitle: string
  let regex = new RegExp('')

  if (language === 'en') {
    title = 'Digital Visualization'
    subtitle = 'Tools and media for teaching'
    regex = regexEN
  } else {
    title = 'Digitale Visualisierung'
    subtitle = 'Werkzeuge und Medien für die Lehre'
    regex = regexDE
  }

  const isMobile = useMobileSizeCheck()

  return (
    <>
      <Box marginTop="40px">
        <Box display="flex" marginBottom="10px">
          <Chip
            style={{ borderRadius: '8px' }}
            label={tag}
            variant="outlined"
            color="primary"
          />
          <Box flexGrow={1} />
          <PageMenu language={language} isMobile={isMobile} />
        </Box>
        <Box display="flex">
          <Link href="/">
            <a style={{ textDecoration: 'none' }}>
              <Typography variant="h1" color="primary">
                {title}
              </Typography>
            </a>
          </Link>
          <Box flexGrow={1} />
          <LanguageButtons
            linkDE={linkDE}
            linkEN={linkEN}
            regex={regex}
            show={!isMobile}
          />
        </Box>
        <Typography variant="subtitle1" color="primary">
          {subtitle}
        </Typography>
        <Box flexGrow={1} />
      </Box>
      <div style={{ float: 'right', marginTop: 20 }}>
        <LanguageButtons
          linkDE={linkDE}
          linkEN={linkEN}
          regex={regex}
          show={isMobile}
        />
      </div>
    </>
  )
}

export default Header
