import React from 'react'
import { Link } from 'gatsby'
import { Box, Chip, Typography } from '@material-ui/core'
import PageMenu from './Menu'

/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
function Header(props) {
  return (
    <Box marginTop="40px">
      <Box display="flex" marginBottom="10px">
        <Chip
          style={{ borderRadius: '8px' }}
          label={props.tag}
          variant="outlined"
          color="primary"
        />
        <Box flexGrow={1} />
        <PageMenu />
      </Box>
      <Box>
        <Link to="/" style={{ textDecoration: 'none' }}>
          <Typography variant="h1" color="primary">
            Digitale Visualisierung
          </Typography>
        </Link>
      </Box>
      <Typography variant="subtitle1" color="primary">
        Werkzeuge und Medien für die Lehre
      </Typography>
    </Box>
  )
}

export default Header
