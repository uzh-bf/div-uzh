import { Box, Chip, Typography } from '@material-ui/core'
import Link from 'next/link'
import React from 'react'
import PageMenu from './Menu'

const Header = ({
  tag,
  language,
  linkDE,
  linkEN,
}: {
  tag: string
  language: string
  linkDE: string
  linkEN: string
}) => {
  const title =
    language === 'en' ? 'Digital Visualization' : 'Digitale Visualisierung'
  const subtitle =
    language === 'en'
      ? 'Tools and media for teaching'
      : 'Werkzeuge und Medien für die Lehre'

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
          <PageMenu language={language} linkDE={linkDE} linkEN={linkEN} />
        </Box>
        <Box display="flex">
          <Link href="/" passHref>
            <Typography variant="h1" color="primary">
              {title}
            </Typography>
          </Link>
          <Box flexGrow={1} />
        </Box>
        <Typography variant="subtitle1" color="primary">
          {subtitle}
        </Typography>
        <Box flexGrow={1} />
      </Box>
    </>
  )
}

export default Header
