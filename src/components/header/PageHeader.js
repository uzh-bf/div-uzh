import React from "react"
import { Link } from "gatsby"
import { Box, Chip, Typography } from "@material-ui/core"
import { DesktopMenu, MobileMenu } from "./Menu"

/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
function Header(props) {
  return (
    <Box marginBottom="4%" marginTop='20px'>
      <Box display="flex">
        <Chip style={{ borderRadius: "8px" }} label={props.tag} variant="outlined" color="primary"/>
        <Box flexGrow={1}/>
        <DesktopMenu/>
        <MobileMenu/>
      </Box>
      <Box display="flex" align="bottom">
        <Link to="/" style={{ textDecoration: "none" }}><Typography variant="h1"
                                                                    color="primary">{props.title}</Typography></Link>
        <Box flexGrow="1"/>
      </Box>
      <br/>
      <Typography variant="subtitle1" color="primary">{props.text}</Typography>
    </Box>
  )
}

export default Header