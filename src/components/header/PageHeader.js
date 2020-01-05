import React from "react"
import { Link } from "gatsby"
import { Box, Chip, Typography } from "@material-ui/core"
import PageMenu from "./Menu"

/**
 * Simple Header of the page with a title, subtitle and the language buttons
 */
function Header(props) {
  return (
    <Box marginBottom="4%" marginTop='20px'>
      <Box display="flex">
        <Chip style={{ borderRadius: "8px" }} label={props.tag} variant="outlined" color="primary"/>
        <Box flexGrow={1}/>
        <PageMenu/>
      </Box>
      <Link to="/" style={{ textDecoration: "none" }}>
        <Typography variant="h1" color="primary">Digitale Visualisierung</Typography>
      </Link>
      <br/>
      <Typography variant="subtitle1" color="primary">Tools und Medien für die Lehre</Typography>
    </Box>
  )
}

export default Header