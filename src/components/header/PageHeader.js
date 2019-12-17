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
    <Box marginBottom="4%" marginTop='20px'>
      <Box display="flex">
        <Chip style={{ borderRadius:"8px" }} label={ t(props.tag) } variant="outlined" color="primary"/>
        <Box flexGrow={1}/>
        <LanguageSwitcher/>
      </Box>
      <Box display="flex" align="bottom">
      <Link to="/" style={{ textDecoration:"none" }}><Typography variant="h1" color="primary">{ t(props.title) }</Typography></Link>
        <Box flexGrow="1"/>
          <Box display="flex">
            <Box marginRight="5px"><Link to="/" style={{ textDecoration:"none" }}><Typography variant="subtitle1" color="primary">{ t("toolbox") }</Typography></Link></Box>
            <Box marginRight="5px"><Link to="/lunchtalks" style={{ textDecoration:"none" }}><Typography variant="subtitle1" color="primary">{ t("lunchtalks") }</Typography></Link></Box>
            <Box marginRight="5px"><Link to="/about" style={{ textDecoration:"none" }}><Typography variant="subtitle1" color="primary">{ t("about") }</Typography></Link></Box>
          </Box>
      </Box>
      <br/>
      <Typography variant="subtitle1" color="primary">{ t(props.text) }</Typography>
    </Box>
  )
}

export default Header