import React from "react"
import { useTranslation } from "react-i18next"

import Box from '@material-ui/core/Box';
import Typography from '@material-ui/core/Typography';
import Chip from '@material-ui/core/Chip';
import LanguageSwitcher from "./LanguageSwitcher"

/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
function Header (props) {
  const { t } = useTranslation()
  return (
    <div>
      <Box display="flex">
        <Chip style={{ borderRadius:"8px" }} label={ t(props.tag) } variant="outlined" color="primary"/>
        <Box flexGrow={1}/>
        <LanguageSwitcher/>
      </Box>
      <Typography variant="h1" color="primary">
        { t(props.title) }
      </Typography>
      <br/>
      <Typography variant="subtitle1" color="primary">
        { t(props.text) }
      </Typography>
      <br/>
      <br/>
    </div>
  )
}

export default Header