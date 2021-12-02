import { Box, MenuItem, Typography } from '@material-ui/core'
import Link from 'next/link'
import React from 'react'

interface LanguageButtonsProps {
  linkDE: string
  linkEN: string
  regex: RegExp
  language: string
  isMobile: boolean
}
const LanguageButtons = ({
  linkDE,
  linkEN,
  regex,
  language,
  isMobile,
}: LanguageButtonsProps) => {
  const link = language === 'de' ? linkEN : linkDE

  if (!isMobile) {
    return (
      <>
        <Link href={link}>
          <Box marginLeft="20px" key={link}>
            <MenuItem>
              <Typography
                className="mb-4"
                color="primary"
                style={{
                  boxShadow: window.location.pathname.includes('/de')
                    ? '0px 26.5px white'
                    : '',
                }}
              >
                DE{' '}
              </Typography>
              <Typography color="primary"> / </Typography>
              <Typography
                color="primary"
                style={{
                  boxShadow: window.location.pathname.includes('/en')
                    ? '0px 26.5px white'
                    : '',
                }}
              >
                {' '}
                EN
              </Typography>
            </MenuItem>
          </Box>
        </Link>
      </>
    )
  } else {
    return (
      <Link href={link}>
        <Box key={link}>
          <MenuItem>
            <Typography
              className="mb-4 text-black"
              style={{
                boxShadow: window.location.pathname.includes('/de')
                  ? '0px 1px 0 0 black'
                  : '',
              }}
            >
              DE{' '}
            </Typography>
            <Typography className="text-black"> / </Typography>
            <Typography
              className="text-black"
              style={{
                boxShadow: window.location.pathname.includes('/en')
                  ? '0px 1px 0 0 black'
                  : '',
              }}
            >
              {' '}
              EN
            </Typography>
          </MenuItem>
        </Box>
      </Link>
    )
  }
}

export default LanguageButtons
