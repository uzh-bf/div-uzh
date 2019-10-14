import React from "react"
import i18n from "../../i18n"
import { Button, Box, Typography } from '@material-ui/core/'

/**
 * Component to so the user can choose a language manually.
 * The language is however determined automatically from the users browser settings.
 */
function LanguageSwitcher () {
  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  }
  return (
    <Box>
      <Button color="primary" onClick={() => changeLanguage('de')}>DE</Button>
      <Typography color="primary" display="inline">|</Typography>
      <Button color="primary" onClick={() => changeLanguage('en')}>EN</Button>
    </Box>
  )
}

export default LanguageSwitcher