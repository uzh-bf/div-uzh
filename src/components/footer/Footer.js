import React from "react"
import { useTranslation } from "react-i18next"

import uzh_logo from "../../images/uzh.jpg"
import swissuni_logo from "../../images/swissuni.jpg"
import Box from '@material-ui/core/Box';
import Typography from '@material-ui/core/Typography';

/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
function Footer (props) {
  const { t } = useTranslation()
  return (
    <div>
      <Box display="flex">
      <img src={ uzh_logo } alt="UZH Logo"/> 
      <img src={ swissuni_logo } alt="Swissuniversities"/> 
      </Box>
    </div>
  )
}

export default Footer