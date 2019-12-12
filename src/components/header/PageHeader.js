import React from "react"
import { Link } from "gatsby"
import { useTranslation } from "react-i18next"

import { Box, Typography, Chip } from '@material-ui/core';
import LanguageSwitcher from "./LanguageSwitcher"

/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
function Header (props) {
  const { t } = useTranslation()
  return (
    <Box marginBottom="6%">
      <Box display="flex">
        <Chip style={{ borderRadius:"8px" }} label={ t(props.tag) } variant="outlined" color="primary"/>
        <Box flexGrow={1}/>
        <LanguageSwitcher/>
      </Box>
      <Typography variant="h1" color="primary">{ t(props.title) }</Typography>
      <br/>
      <Box display="flex">
        <Typography variant="subtitle1" color="primary">{ t(props.text) }</Typography>
        <Box flexGrow={1}/>
          <Box display="flex">
            <Box marginRight="5px"><Link to="/"><Typography variant="subtitle1" color="primary">Werkzeuge</Typography></Link></Box>
            <Box marginRight="5px"><Link to="/lunchtalks"><Typography variant="subtitle1" color="primary">Lunchtalks</Typography></Link></Box>
            <Box marginRight="5px"><Link to="/pilot"><Typography variant="subtitle1" color="primary">Pilot</Typography></Link></Box>
            <Box marginRight="5px"><Link to="/about"><Typography variant="subtitle1" color="primary">Über div</Typography></Link></Box>
          </Box>
        </Box>
      </Box>
  )
}

export default Header