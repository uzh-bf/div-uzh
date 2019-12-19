import React from "react"
import { Link } from "gatsby"
import { useTranslation } from "react-i18next"

import { Box, Typography, Chip } from '@material-ui/core';
import LanguageSwitcher from "./LanguageSwitcher"
import { MobileMenu, DesktopMenu } from "./Menu";

/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
function Header (props) {
  const { t } = useTranslation()
  return (
    <Box marginBottom="4%" marginTop='20px'>
      <Box display="flex">
        <MobileMenu/>
        <Chip style={{ borderRadius:"8px" }} label={ t(props.tag) } variant="outlined" color="primary"/>
        <Box flexGrow={1}/>
        <LanguageSwitcher/>
      </Box>
      <Box display="flex" align="bottom">
        <Link to="/" style={{ textDecoration:"none" }}><Typography variant="h1" color="primary">{ t(props.title) }</Typography></Link>
        <Box flexGrow="1"/>
        <DesktopMenu/>
      </Box>
      <br/>
      <Typography variant="subtitle1" color="primary">{ t(props.text) }</Typography>
    </Box>
  )
}

export default Header